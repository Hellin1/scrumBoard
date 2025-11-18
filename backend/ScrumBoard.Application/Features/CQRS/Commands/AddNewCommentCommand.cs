using MediatR;

namespace ScrumBoard.Application.Features.CQRS.Commands;

public sealed class AddNewCommentCommand : IRequest<Unit>
{
    public string UserId { get; set; }
    public string IssueId { get; set; }
    public string Content { get; set; }
}