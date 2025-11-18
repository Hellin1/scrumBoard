using System.Buffers;
using System.Diagnostics;
using System.IO.Compression;
using System.Text;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.ResponseCompression;
using ScrumBoard.Application;
using ScrumBoard.Application.Exceptions;
using ScrumBoard.Persistence;

var builder = WebApplication.CreateBuilder(args);

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>();

// Add services to the container.
builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddApplicationServices();
builder.Services.AddPersistenceServices(builder.Configuration);

builder.Services.AddResponseCompression(options =>
{
    options.EnableForHttps = true;
    options.Providers.Add<BrotliCompressionProvider>();
    options.Providers.Add<GzipCompressionProvider>();
});
builder.Services.Configure<GzipCompressionProviderOptions>(o =>
    o.Level = CompressionLevel.Fastest);
builder.Services.Configure<BrotliCompressionProviderOptions>(o =>
    o.Level = CompressionLevel.Fastest);

builder.Services.AddCors(options =>
{
    options.AddPolicy("WebFrontEnd",
        policy => policy.WithOrigins(allowedOrigins!)
            .SetIsOriginAllowedToAllowWildcardSubdomains()
            .AllowAnyMethod()
            .AllowAnyHeader());
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
    app.UseDeveloperExceptionPage();
}

app.UseExceptionHandler(options =>
{
    options.Run(async context =>
    {
        var ex = context.Features.Get<IExceptionHandlerPathFeature>()?.Error;

        var logger = context.RequestServices.GetRequiredService<ILogger<Program>>();
        logger.LogError(ex, "Unhandled exception while processing {Path}", context.Request.Path);

        var (status, title) = ex switch
        {
            ValidationException => (400, "Validation failed"),
            NotFoundException => (404, "Not found"),
            _ => (500, "Internal server error")
        };

        context.Response.StatusCode = status;
        context.Response.ContentType = "application/problem+json";

        await context.Response.WriteAsJsonAsync(new ProblemDetails
        {
            Title = title,
            Detail = ex?.Message,
            Status = status
        });
    });
});

app.UseHttpsRedirection();
app.UseCors("WebFrontEnd");
app.UseResponseCompression();

app.Use(async (context, next) =>
{
    var logger = context.RequestServices.GetRequiredService<ILogger<Program>>();
    var startTime = Stopwatch.GetTimestamp();
    // var isTrue = true;
    // string requestBody = string.Empty;
    // if (isTrue)
    // {
    //     if (context.Request.Body.CanSeek)
    //     {
    //         context.Request.Body.Seek(0, SeekOrigin.Begin);
    //         using StreamReader reader = new(context.Request.Body, Encoding.UTF8, false, 1024, true);
    //         requestBody = await reader.ReadToEndAsync();
    //     }
    //
    //     context.Request.Body.Position = 0;
    // }

    await next(context);
    TimeSpan delta = Stopwatch.GetElapsedTime(startTime);
    logger.LogInformation("{Method} {Path} responded {StatusCode} in {Elapsed}ms",
        context.Request.Method, context.Request.Path, context.Response.StatusCode, delta.TotalMilliseconds
    );
});

app.UseAuthorization();
app.MapControllers();
app.Run();

async Task<List<string>> GetListOfStringsFromStream(Stream requestBody)
{
    // Build up the request body in a string builder.
    StringBuilder builder = new StringBuilder();

    // Rent a shared buffer to write the request body into.
    byte[] buffer = ArrayPool<byte>.Shared.Rent(4096);

    while (true)
    {
        var bytesRemaining = await requestBody.ReadAsync(buffer, offset: 0, buffer.Length);
        if (bytesRemaining == 0)
        {
            break;
        }

        // Append the encoded string into the string builder.
        var encodedString = Encoding.UTF8.GetString(buffer, 0, bytesRemaining);
        builder.Append(encodedString);
    }

    ArrayPool<byte>.Shared.Return(buffer);

    var entireRequestBody = builder.ToString();

    // Split on \n in the string.
    return new List<string>(entireRequestBody.Split("\n"));
}