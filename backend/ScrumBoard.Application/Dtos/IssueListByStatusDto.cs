namespace ScrumBoard.Application.Dtos;

public sealed class IssueListByStatusDto
{
    public List<IssueListDto> Todo { get; set; }
    public List<IssueListDto> InProgress { get; set; }
    public List<IssueListDto> Testing { get; set; }
    // public List<ListIssueDto> InReview { get; set; }
    public List<IssueListDto> Done { get; set; }
}