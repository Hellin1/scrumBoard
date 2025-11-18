using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Domain.Entities;

namespace ScrumBoard.Persistence.Collections;

public static class UserCollectionIndexes
{
    public static void EnsureIndexes(IMongoDatabase database)
    {
        var collection = database.GetCollection<User>(MongoCollections.Users);

        var indexModels = new List<CreateIndexModel<User>>
        {
            new(Builders<User>.IndexKeys.Ascending(u => u.Name)),
            new(Builders<User>.IndexKeys.Ascending(u => u.Email), new CreateIndexOptions { Unique = true }),
            new(Builders<User>.IndexKeys.Descending(u => u.CreatedAt)),
        };

        collection.Indexes.CreateMany(indexModels);
    }
}