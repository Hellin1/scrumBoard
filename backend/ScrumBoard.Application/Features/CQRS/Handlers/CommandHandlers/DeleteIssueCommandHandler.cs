using MediatR;
using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Application.Features.CQRS.Commands;
using ScrumBoard.Domain.Entities;

namespace ScrumBoard.Application.Features.CQRS.Handlers.CommandHandlers;

public class DeleteIssueCommandHandler : IRequestHandler<DeleteIssueCommand, Unit>
{
    private readonly IMongoCollection<Issue> _issues;

    public DeleteIssueCommandHandler(IMongoDatabase database)
    {
        _issues = database.GetCollection<Issue>(MongoCollections.Issues);
    }


    public async Task<Unit> Handle(DeleteIssueCommand request, CancellationToken token)
    {
        await _issues.DeleteOneAsync(i => i.Id == request.IssueId, token);

        return Unit.Value;
    }
}