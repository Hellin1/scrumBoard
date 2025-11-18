using MediatR;

namespace ScrumBoard.Application.Features.CQRS.Commands;

public sealed class DeleteIssueCommand : IRequest<Unit>
{
    public DeleteIssueCommand(string issueId)
    {
        IssueId = issueId;
    }

    public string IssueId { get; set; }
}