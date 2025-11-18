using MediatR;

namespace ScrumBoard.Application.Features.CQRS.Commands;

public sealed class ChangeIssueStatusCommand : IRequest<Unit>
{
    public string IssueId { get; set; }
    public string NewStatus { get; set; }
}