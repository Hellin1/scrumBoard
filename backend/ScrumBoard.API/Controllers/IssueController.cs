using MediatR;
using Microsoft.AspNetCore.Mvc;
using ScrumBoard.Application.Features.CQRS.Commands;
using ScrumBoard.Application.Features.CQRS.Queries;

namespace ScrumBoard.API.Controllers;

[ApiController]
[Route("[controller]/[action]")]
public sealed class IssueController(IMediator mediator) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetIssueDetail(string id, CancellationToken token)
    {
        var issueDetail = await mediator.Send(new GetIssueDetailQuery(id), token);
        return Ok(issueDetail);
    }

    [HttpGet]
    public async Task<IActionResult> ListUserIssues(string userId, CancellationToken token)
    {
        var userIssues = await mediator.Send(new ListIssuesByUserIdQuery(userId), token);
        return Ok(userIssues);
    }

    [HttpGet]
    public async Task<IActionResult> ListIssueTypes(CancellationToken token)
    {
        var issueTypes = await mediator.Send(new ListIssueTypesQuery(), token);
        return Ok(issueTypes);
    }

    [HttpGet]
    public async Task<IActionResult> ListIssueStatuses(CancellationToken token)
    {
        var issueStatuses = await mediator.Send(new ListIssueStatusesQuery(), token);
        return Ok(issueStatuses);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateIssueCommand cmd, CancellationToken token)
    {
        await mediator.Send(cmd, token);
        return Created();
    }

    [HttpPatch]
    public async Task<IActionResult> ChangeStatus(ChangeIssueStatusCommand cmd, CancellationToken token)
    {
        await mediator.Send(cmd, token);
        return NoContent();
    }

    [HttpDelete]
    public async Task<IActionResult> Delete(DeleteIssueCommand cmd, CancellationToken token)
    {
        await mediator.Send(cmd, token);
        return NoContent();
    }
}// fix change Status error