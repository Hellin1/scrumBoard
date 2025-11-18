using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Persistence.Collections;

namespace ScrumBoard.Persistence;

public static class ServiceRegistration
{
    public static void AddPersistenceServices(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddSingleton<IMongoClient>(serviceProvider =>
        {
            var connStr = configuration.GetConnectionString("MongoDB");
            return new MongoClient(connStr);
        });
        services.AddScoped<IMongoDatabase>(serviceProvider =>
        {
            var client = serviceProvider.GetRequiredService<IMongoClient>();
            var dbName = configuration.GetSection("MongoDB:DatabaseName").Value ?? "ScrumBoard";
            var database = client.GetDatabase(dbName);

            MongoIndexes.EnsureAll(database);
            return database;
        });


        // db, service, etc
    }
}