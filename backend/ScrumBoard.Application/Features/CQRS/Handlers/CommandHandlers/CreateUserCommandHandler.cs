using MediatR;
using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Application.Features.CQRS.Commands;
using ScrumBoard.Domain.Entities;

namespace ScrumBoard.Application.Features.CQRS.Handlers.CommandHandlers;

public class CreateUserCommandHandler : IRequestHandler<CreateUserCommand, Unit>
{
    private readonly IMongoCollection<User> _users;

    public CreateUserCommandHandler(IMongoDatabase database)
    {
        _users = database.GetCollection<User>(MongoCollections.Users);
    }

    public async Task<Unit> Handle(CreateUserCommand request, CancellationToken token)
    {
        var email = request.Email.Trim().ToLower();

        var existingUser = await _users.Find(u => u.Email == email).FirstOrDefaultAsync(token);
        if (existingUser != null)
            throw new InvalidOperationException("Email is already taken.");

        if (request.Password != request.ConfirmPassword)
            throw new Exception("Passwords don't match");

        var hashedPassword = BCrypt.Net.BCrypt.HashPassword(request.Password);
        User user = new()
        {
            Name = request.Name,
            Email = email,
            Password = hashedPassword,
        };

        await _users.InsertOneAsync(user, cancellationToken: token);

        return Unit.Value;
    }
}