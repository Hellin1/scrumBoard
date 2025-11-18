using MediatR;
using Microsoft.AspNetCore.Mvc;
using ScrumBoard.Application.Features.CQRS.Commands;
using ScrumBoard.Application.Features.CQRS.Queries;

namespace ScrumBoard.API.Controllers;

[ApiController]
[Route("[controller]/[action]")]
public sealed class UserController(IMediator mediator) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> List(CancellationToken token)
    {
        var users = await mediator.Send(new ListUsersQuery(), token);
        return Ok(users);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateUserCommand cmd, CancellationToken token)
    {
        await mediator.Send(cmd, token);
        return Created();
    }
}