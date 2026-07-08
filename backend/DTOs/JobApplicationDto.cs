namespace JobTracker.DTOs
{
    public class JobApplicationDto
    {
        public int Id { get; set; }
        public string Company { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string? Link { get; set; }
        public string DateApplied { get; set; } = string.Empty;
        public string Status { get; set; } = "applied";
        public string? Notes { get; set; }
        public string? FollowUpDate { get; set; }
    }

    public class CreateJobApplicationDto
    {
        public string Company { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string? Link { get; set; }
        public string DateApplied { get; set; } = string.Empty;
        public string Status { get; set; } = "applied";
        public string? Notes { get; set; }
        public string? FollowUpDate { get; set; }
    }
}
