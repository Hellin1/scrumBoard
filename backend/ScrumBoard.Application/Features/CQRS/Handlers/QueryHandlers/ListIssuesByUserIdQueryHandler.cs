using MediatR;
using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Application.Dtos;
using ScrumBoard.Application.Features.CQRS.Queries;
using ScrumBoard.Domain.Entities;
using ScrumBoard.Domain.Enums;

namespace ScrumBoard.Application.Features.CQRS.Handlers.QueryHandlers;

public class ListIssuesByUserIdQueryHandler : IRequestHandler<ListIssuesByUserIdQuery, IssueListByStatusDto>
{
    private readonly IMongoCollection<Issue> _issues;

    public ListIssuesByUserIdQueryHandler(IMongoDatabase database)
    {
        _issues = database.GetCollection<Issue>(MongoCollections.Issues);
    }

    public async Task<IssueListByStatusDto> Handle(ListIssuesByUserIdQuery request, CancellationToken cancellationToken)
    {
        var pipeline = _issues.Aggregate()
            .Match(i => i.AssigneeId == request.AssigneeId)
            .Group(
                i => i.Status,
                g => new
                {
                    Status = g.Key,
                    Issues = g.Select(i => new IssueListDto
                    {
                        Id = i.Id,
                        WorkType = i.WorkType.ToString(),
                        Status = i.Status.ToString(),
                        Summary = i.Summary,
                        Description = i.Description,
                        StartDate = i.StartDate
                    }).ToList()
                }
            );

        var grouped = await pipeline.ToListAsync(cancellationToken);
        var dto = new IssueListByStatusDto
        {
            Todo = grouped.FirstOrDefault(g => g.Status == IssueStatus.ToDo)?.Issues ?? [],
            InProgress = grouped.FirstOrDefault(g => g.Status == IssueStatus.InProgress)?.Issues ?? [],
            Testing = grouped.FirstOrDefault(g => g.Status == IssueStatus.Testing)?.Issues ?? [],
            Done = grouped.FirstOrDefault(g => g.Status == IssueStatus.Done)?.Issues ?? []
        };

        return dto;
    }
}