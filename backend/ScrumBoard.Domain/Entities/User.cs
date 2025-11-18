using MongoDB.Bson.Serialization.Attributes;

namespace ScrumBoard.Domain.Entities;

public sealed class User
{
    [BsonId]
    [BsonRepresentation(MongoDB.Bson.BsonType.ObjectId)]
    public string Id { get; set; }
    [BsonElement("name")]
    public string Name { get; set; }
    [BsonElement("email")]
    public string Email { get; set; }
    [BsonElement("password")]
    public string Password { get; set; }
    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    [BsonElement("updatedAt")]
    [BsonIgnoreIfNull] 
    public DateTime? UpdatedAt { get; set; }
}