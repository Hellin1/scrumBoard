namespace ScrumBoard.Application.Dtos;

public sealed class IssueListDto
{
    public string Id { get; set; }
    public string? AssigneeId { get; set; }
    public string AssigneeName { get; set; }
    public string WorkType { get; set; }
    public string Status { get; set; }
    public string Summary { get; set; }
    public string Description { get; set; }
    public List<CommentListDto> Comments { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
}