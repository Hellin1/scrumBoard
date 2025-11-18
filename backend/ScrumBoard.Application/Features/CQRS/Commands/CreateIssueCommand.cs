using MediatR;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace ScrumBoard.Application.Features.CQRS.Commands;

public sealed class CreateIssueCommand : IRequest<Unit>
{
    public string WorkType { get; set; }
    public string? Priority { get; set; }
    public string Status { get; set; }
    public string Summary { get; set; }
    public string Description { get; set; }
    public string? AssigneeId { get; set; }
    public string? ParentId { get; set; }
}