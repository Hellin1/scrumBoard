using MediatR;
using ScrumBoard.Application.Dtos;
using ScrumBoard.Application.Features.CQRS.Queries;
using ScrumBoard.Domain.Enums;

namespace ScrumBoard.Application.Features.CQRS.Handlers.QueryHandlers;

public class ListIssueStatusesQueryHandler : IRequestHandler<ListIssueStatusesQuery, List<IssueStatusListDto>>
{
    public Task<List<IssueStatusListDto>> Handle(ListIssueStatusesQuery request,
        CancellationToken cancellationToken)
    {
        List<IssueStatusListDto> issuestatuses =
        [
            .. Enum.GetValues<IssueStatus>()
                .Select(e => new IssueStatusListDto
                {
                    Id = e.ToString(),
                    Name = e.ToString()
                })
        ];

        return Task.FromResult(issuestatuses);
    }
}