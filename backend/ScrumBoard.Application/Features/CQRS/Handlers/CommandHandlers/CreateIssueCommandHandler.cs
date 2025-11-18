using MediatR;
using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Application.Features.CQRS.Commands;
using ScrumBoard.Domain.Entities;
using ScrumBoard.Domain.Enums;

namespace ScrumBoard.Application.Features.CQRS.Handlers.CommandHandlers;

public class CreateIssueCommandHandler : IRequestHandler<CreateIssueCommand, Unit>
{
    private readonly IMongoCollection<Issue> _issues;

    public CreateIssueCommandHandler(IMongoDatabase database)
    {
        _issues = database.GetCollection<Issue>(MongoCollections.Issues);
    }

    public async Task<Unit> Handle(CreateIssueCommand request, CancellationToken token)
    {
        Issue issue = new()
        {
            Priority = string.IsNullOrEmpty(request.Priority) ? Priority.Medium : Enum.Parse<Priority>(request.Priority),
            Summary = request.Summary,
            Description = request.Description,
            Status = Enum.Parse<IssueStatus>(request.Status),
            WorkType = Enum.Parse<IssueType>(request.WorkType),
            AssigneeId = request.AssigneeId,
            ParentId = request.ParentId,
        };

        await _issues.InsertOneAsync(issue, cancellationToken: token);
        return Unit.Value;
    }
}