using MediatR;

namespace ScrumBoard.Application.Features.CQRS.Commands;

public sealed class CreateUserCommand : IRequest<Unit>
{
    public string Name { get; set; }
    public string Email { get; set; }
    public string Password { get; set; }
    public string ConfirmPassword { get; set; }
}
