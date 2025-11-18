using MediatR;
using ScrumBoard.Application.Dtos;
using ScrumBoard.Application.Features.CQRS.Queries;
using ScrumBoard.Domain.Enums;

namespace ScrumBoard.Application.Features.CQRS.Handlers.QueryHandlers;

public class ListIssueTypesQueryHandler : IRequestHandler<ListIssueTypesQuery, List<IssueTypesListDto>>
{
    public Task<List<IssueTypesListDto>> Handle(ListIssueTypesQuery request, CancellationToken cancellationToken)
    {
        List<IssueTypesListDto> issueTypes =
        [
            .. Enum.GetValues<IssueType>()
                .Select(e => new IssueTypesListDto
                {
                    Id = e.ToString(),
                    Name = e.ToString()
                })
        ];

        return Task.FromResult(issueTypes);
    }
}