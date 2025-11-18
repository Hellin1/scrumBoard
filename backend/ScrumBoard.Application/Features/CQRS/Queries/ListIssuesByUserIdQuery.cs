using MediatR;
using ScrumBoard.Application.Dtos;

namespace ScrumBoard.Application.Features.CQRS.Queries;

public sealed class ListIssuesByUserIdQuery(string assigneeId) : IRequest<IssueListByStatusDto>
{
    public string AssigneeId { get; set; } = assigneeId;
}