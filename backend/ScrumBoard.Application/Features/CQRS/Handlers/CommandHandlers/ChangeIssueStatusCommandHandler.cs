using MediatR;
using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Application.Features.CQRS.Commands;
using ScrumBoard.Domain.Entities;
using ScrumBoard.Domain.Enums;

namespace ScrumBoard.Application.Features.CQRS.Handlers.CommandHandlers;

public class ChangeIssueStatusCommandHandler : IRequestHandler<ChangeIssueStatusCommand, Unit>
{
    private readonly IMongoCollection<Issue> _issues;

    public ChangeIssueStatusCommandHandler(IMongoDatabase database)
    {
        _issues = database.GetCollection<Issue>(MongoCollections.Issues);
    }

    public async Task<Unit> Handle(ChangeIssueStatusCommand request, CancellationToken token)
    {
        var filter = Builders<Issue>.Filter.Eq(i => i.Id, request.IssueId);
        var update = Builders<Issue>.Update
            .Set(i => i.Status, Enum.Parse<IssueStatus>(request.NewStatus));

        await _issues.UpdateOneAsync(filter, update, cancellationToken: token);
        return Unit.Value;
    }
}