using MediatR;
using ScrumBoard.Application.Dtos;

namespace ScrumBoard.Application.Features.CQRS.Queries;

public sealed class GetIssueDetailQuery : IRequest<IssueListDto>
{
    public string IssueId { get; set; }

    public GetIssueDetailQuery(string issueId)
    {
        IssueId = issueId;
    }
}