using MediatR;
using MongoDB.Bson;
using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Application.Features.CQRS.Commands;
using ScrumBoard.Domain.Entities;

namespace ScrumBoard.Application.Features.CQRS.Handlers.CommandHandlers;

public class AddNewCommentCommandHandler : IRequestHandler<AddNewCommentCommand, Unit>
{
    private readonly IMongoCollection<Issue> _issues;
    private readonly IMongoCollection<User> _users;

    public AddNewCommentCommandHandler(IMongoDatabase database)
    {
        _issues = database.GetCollection<Issue>(MongoCollections.Issues);
        _users = database.GetCollection<User>(MongoCollections.Users);
    }

    public async Task<Unit> Handle(AddNewCommentCommand request, CancellationToken cancellationToken)
    {
        var user = await _users.Find(u => u.Id == request.UserId).FirstOrDefaultAsync(cancellationToken);

        var filter = Builders<Issue>.Filter.Eq(i => i.Id, request.IssueId);
        var update = Builders<Issue>.Update.Push(i => i.Comments, new Comment
        {
            Id = ObjectId.GenerateNewId().ToString(),
            Content = request.Content,
            CreatedAt = DateTime.UtcNow,
            UserId = request.UserId,
            UserName = user.Name
        });
        await _issues.UpdateOneAsync(filter, update, cancellationToken: cancellationToken);

        return Unit.Value;
    }
}