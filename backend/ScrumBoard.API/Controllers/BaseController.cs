using Microsoft.AspNetCore.Mvc;
using ScrumBoard.Application.Responses;

namespace ScrumBoard.API.Controllers;

public class BaseController : ControllerBase
{
    protected IActionResult HandleCommandResult<TResult>(ResultModel<TResult> result)
    {
        if (result.IsSuccessful)
        {
            return Ok(result.Data);
        }

        if (!string.IsNullOrEmpty(result.Message))
        {
            return BadRequest(result.Message);
        }

        return StatusCode(StatusCodes.Status500InternalServerError,
            "An unexpected error occurred while processing the command");
    }

    protected IActionResult HandleQueryResult<TResult>(ResultModel<TResult> result)
    {
        if (result.IsSuccessful)
        {
            return Ok(result.Data);
        }

        if (!string.IsNullOrEmpty(result.Message))
        {
            return BadRequest(result.Message);
        }


        return StatusCode(StatusCodes.Status500InternalServerError,
            "An unexpected error occurred while processing the query");
    }
}