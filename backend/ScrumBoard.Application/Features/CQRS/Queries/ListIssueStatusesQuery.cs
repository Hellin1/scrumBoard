using MediatR;
using ScrumBoard.Application.Dtos;

namespace ScrumBoard.Application.Features.CQRS.Queries;

public sealed class ListIssueStatusesQuery : IRequest<List<IssueStatusListDto>>
{
}