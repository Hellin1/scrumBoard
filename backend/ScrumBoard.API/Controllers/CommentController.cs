using MediatR;
using Microsoft.AspNetCore.Mvc;
using ScrumBoard.Application.Features.CQRS.Commands;

namespace ScrumBoard.API.Controllers;

[ApiController]
[Route("[controller]/[action]")]
public sealed class CommentController(IMediator mediator) : BaseController
{
    [HttpPost]
    public async Task<IActionResult> Create(AddNewCommentCommand cmd, CancellationToken token)
    {
        await mediator.Send(cmd, token);
        return Created();
    }
}