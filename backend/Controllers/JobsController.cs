using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using JobTracker.Data;
using JobTracker.Models;
using JobTracker.DTOs;

namespace JobTracker.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class JobsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public JobsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/jobs
        [HttpGet]
        public async Task<ActionResult<IEnumerable<JobApplicationDto>>> GetJobs()
        {
            var jobs = await _context.JobApplications
                .OrderByDescending(j => j.DateApplied)
                .ToListAsync();

            return Ok(jobs.Select(MapToDto));
        }

        // GET: api/jobs/5
        [HttpGet("{id}")]
        public async Task<ActionResult<JobApplicationDto>> GetJob(int id)
        {
            var job = await _context.JobApplications.FindAsync(id);
            if (job == null) return NotFound();
            return Ok(MapToDto(job));
        }

        // POST: api/jobs
        [HttpPost]
        public async Task<ActionResult<JobApplicationDto>> CreateJob(CreateJobApplicationDto dto)
        {
            var job = new JobApplication
            {
                Company = dto.Company,
                Title = dto.Title,
                Link = dto.Link,
                DateApplied = DateTime.Parse(dto.DateApplied),
                Status = dto.Status,
                Notes = dto.Notes,
                FollowUpDate = dto.FollowUpDate != null ? DateTime.Parse(dto.FollowUpDate) : null,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.JobApplications.Add(job);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetJob), new { id = job.Id }, MapToDto(job));
        }

        // PUT: api/jobs/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateJob(int id, CreateJobApplicationDto dto)
        {
            var job = await _context.JobApplications.FindAsync(id);
            if (job == null) return NotFound();

            job.Company = dto.Company;
            job.Title = dto.Title;
            job.Link = dto.Link;
            job.DateApplied = DateTime.Parse(dto.DateApplied);
            job.Status = dto.Status;
            job.Notes = dto.Notes;
            job.FollowUpDate = dto.FollowUpDate != null ? DateTime.Parse(dto.FollowUpDate) : null;
            job.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return Ok(MapToDto(job));
        }

        // DELETE: api/jobs/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteJob(int id)
        {
            var job = await _context.JobApplications.FindAsync(id);
            if (job == null) return NotFound();

            _context.JobApplications.Remove(job);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        private static JobApplicationDto MapToDto(JobApplication job) => new()
        {
            Id = job.Id,
            Company = job.Company,
            Title = job.Title,
            Link = job.Link,
            DateApplied = job.DateApplied.ToString("yyyy-MM-dd"),
            Status = job.Status,
            Notes = job.Notes,
            FollowUpDate = job.FollowUpDate?.ToString("yyyy-MM-dd")
        };
    }
}
