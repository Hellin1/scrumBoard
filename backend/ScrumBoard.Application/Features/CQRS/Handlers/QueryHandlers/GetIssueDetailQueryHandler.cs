using MediatR;
using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Application.Dtos;
using ScrumBoard.Application.Features.CQRS.Queries;
using ScrumBoard.Domain.Entities;

namespace ScrumBoard.Application.Features.CQRS.Handlers.QueryHandlers;

public class GetIssueDetailQueryHandler : IRequestHandler<GetIssueDetailQuery, IssueListDto>
{
    private readonly IMongoCollection<Issue> _issues;
    private readonly IMongoCollection<User> _users;

    public GetIssueDetailQueryHandler(IMongoDatabase database)
    {
        _issues = database.GetCollection<Issue>(MongoCollections.Issues);
        _users = database.GetCollection<User>(MongoCollections.Users);
    }

    public async Task<IssueListDto> Handle(GetIssueDetailQuery request, CancellationToken token)
    {
        var issue = await _issues.Find(i => i.Id == request.IssueId).FirstOrDefaultAsync(token);
        
        User? assignee = null;
        if (!string.IsNullOrEmpty(issue.AssigneeId))
        {
            assignee = await _users.Find(u => u.Id == issue.AssigneeId).FirstOrDefaultAsync(token);
        }

        var dto = new IssueListDto
        {
            Id = issue.Id,
            WorkType = issue.WorkType.ToString(),
            Status = issue.Status.ToString(),
            Summary = issue.Summary,
            Description = issue.Description,
            AssigneeId = issue.AssigneeId,
            AssigneeName = assignee?.Name ?? string.Empty,
            Comments = issue.Comments
                .OrderByDescending(c => c.UpdatedAt)
                .ThenByDescending(c => c.CreatedAt)
                .Select(c => new CommentListDto
                {
                    Id = c.Id,
                    Content = c.Content,
                    UserId = c.UserId,
                    UserName = c.UserName,
                    CreatedAt = c.CreatedAt,
                    UpdatedAt = c.UpdatedAt
                }).ToList(),
            StartDate = issue.StartDate,
            CreatedAt = issue.CreatedAt,
            UpdatedAt = issue.UpdatedAt
        };

        return dto;
    }
}