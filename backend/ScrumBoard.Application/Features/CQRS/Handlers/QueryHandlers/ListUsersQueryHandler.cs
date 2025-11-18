using MediatR;
using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Application.Dtos;
using ScrumBoard.Application.Features.CQRS.Queries;
using ScrumBoard.Domain.Entities;

namespace ScrumBoard.Application.Features.CQRS.Handlers.QueryHandlers;

public class ListUsersQueryHandler : IRequestHandler<ListUsersQuery, List<UserListDto>>
{
    private readonly IMongoCollection<User> _users;

    public ListUsersQueryHandler(IMongoDatabase database)
    {
        _users = database.GetCollection<User>(MongoCollections.Users);
    }

    public async Task<List<UserListDto>> Handle(ListUsersQuery request, CancellationToken cancellationToken)
    {
        var users = await _users.Find(_ => true).Project(u => new UserListDto
        {
            Id = u.Id,
            Name = u.Name,
            Email = u.Email,
        }).ToListAsync(cancellationToken);

        return users;
    }
}