using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using ScrumBoard.Domain.Enums;

namespace ScrumBoard.Domain.Entities;

public sealed class Issue
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; }

    [BsonElement("workType")]
    [BsonRepresentation(BsonType.String)]
    public IssueType WorkType { get; set; }

    [BsonElement("status")]
    [BsonRepresentation(BsonType.String)]
    public IssueStatus Status { get; set; }

    [BsonElement("summary")]
    public string Summary { get; set; }

    [BsonElement("description")]
    public string Description { get; set; }

    [BsonElement("assigneeId")]
    [BsonIgnoreIfNull]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? AssigneeId { get; set; }

    [BsonElement("priority")]
    [BsonRepresentation(BsonType.String)]
    public Priority Priority { get; set; }

    [BsonElement("comments")]
    public List<Comment> Comments { get; set; } = [];

    [BsonElement("parentId")]
    [BsonRepresentation(BsonType.ObjectId)]
    [BsonIgnoreIfNull]
    public string? ParentId { get; set; }

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    [BsonElement("updatedAt")]
    [BsonIgnoreIfNull] 
    public DateTime? UpdatedAt { get; set; }
    [BsonElement("startDate")]
    [BsonIgnoreIfNull] 
    public DateTime? StartDate { get; set; }
}


public sealed class Comment
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; }

    [BsonElement("userId")]
    [BsonRepresentation(BsonType.ObjectId)]
    public string UserId { get; set; }

    [BsonElement("userName")]
    public string UserName { get; set; }

    [BsonElement("content")]
    public string Content { get; set; }

    [BsonElement("createdAt")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    [BsonElement("updatedAt")]
    [BsonIgnoreIfNull]
    public DateTime? UpdatedAt { get; set; }
}