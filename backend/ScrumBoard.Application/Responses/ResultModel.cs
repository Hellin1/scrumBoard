namespace ScrumBoard.Application.Responses;

public sealed class ResultModel<T>
{
    public bool IsSuccessful { get; set; }
    public string? Message { get; set; }
    public T? Data { get; set; }
}
