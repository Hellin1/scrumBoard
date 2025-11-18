using MongoDB.Driver;
using ScrumBoard.Persistence.Collections;

namespace ScrumBoard.Persistence;

public static class MongoIndexes
{
    public static void EnsureAll(IMongoDatabase db)
    {
        IssueCollectionIndexes.EnsureIndexes(db);
        UserCollectionIndexes.EnsureIndexes(db);
    }
}