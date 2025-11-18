using MongoDB.Driver;
using ScrumBoard.Application.Constants.Mongo;
using ScrumBoard.Domain.Entities;

namespace ScrumBoard.Persistence.Collections;

public static class IssueCollectionIndexes
{
    public static void EnsureIndexes(IMongoDatabase database)
    {
        var collection = database.GetCollection<Issue>(MongoCollections.Issues);

        var indexModels = new List<CreateIndexModel<Issue>>
        {
            new(Builders<Issue>.IndexKeys.Ascending(i => i.Status)),
            new(Builders<Issue>.IndexKeys.Ascending(i => i.AssigneeId)),
            new(Builders<Issue>.IndexKeys.Descending(i => i.CreatedAt)),
        };

        collection.Indexes.CreateMany(indexModels);
    }
}