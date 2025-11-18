using MediatR;
using ScrumBoard.Application.Dtos;

namespace ScrumBoard.Application.Features.CQRS.Queries;

public sealed class ListUsersQuery : IRequest<List<UserListDto>>
{
}
