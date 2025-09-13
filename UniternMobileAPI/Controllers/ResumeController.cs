using Microsoft.AspNetCore.Mvc;
using UniternMobileAPI.Models;

namespace UniternMobileAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ResumeController : ControllerBase
    {
        private static ResumeData _resumeData = new ResumeData
        {
            Id = 1,
            Name = "John Doe",
            Email = "john.doe@example.com",
            Summary = "Experienced software developer with 5+ years in mobile and web development.",
            Skills = new List<string> { "React Native", "ASP.NET", "C#", "JavaScript", "TypeScript", "SQL Server" },
            WorkHistory = new List<WorkExperience>
            {
                new WorkExperience
                {
                    Company = "Tech Solutions Inc.",
                    Position = "Senior Software Developer",
                    StartDate = new DateTime(2021, 1, 1),
                    EndDate = null,
                    Description = "Lead mobile app development using React Native and backend API development with ASP.NET Core."
                },
                new WorkExperience
                {
                    Company = "Digital Innovations LLC",
                    Position = "Software Developer",
                    StartDate = new DateTime(2019, 6, 1),
                    EndDate = new DateTime(2020, 12, 31),
                    Description = "Developed web applications using React and Node.js, collaborated with cross-functional teams."
                }
            },
            Education = new List<Education>
            {
                new Education
                {
                    Institution = "University of Technology",
                    Degree = "Bachelor of Science",
                    Field = "Computer Science",
                    GraduationDate = new DateTime(2019, 5, 1)
                }
            }
        };

        [HttpGet]
        public ActionResult<ResumeData> GetResume()
        {
            return Ok(_resumeData);
        }

        [HttpPut]
        public ActionResult<ResumeData> UpdateResume([FromBody] ResumeData updatedResume)
        {
            _resumeData.Name = updatedResume.Name;
            _resumeData.Email = updatedResume.Email;
            _resumeData.Summary = updatedResume.Summary;
            _resumeData.Skills = updatedResume.Skills;
            _resumeData.WorkHistory = updatedResume.WorkHistory;
            _resumeData.Education = updatedResume.Education;
            
            return Ok(_resumeData);
        }

        [HttpPost("analyze")]
        public ActionResult<object> AnalyzeResume([FromBody] ResumeData resume)
        {
            var analysis = new
            {
                Score = 85,
                Strengths = new List<string>
                {
                    "Strong technical skills in modern frameworks",
                    "Good progression in career responsibilities",
                    "Relevant work experience"
                },
                Improvements = new List<string>
                {
                    "Add more quantifiable achievements",
                    "Include certifications or training",
                    "Add soft skills and leadership experience"
                },
                RecommendedSkills = new List<string>
                {
                    "Cloud platforms (AWS/Azure)",
                    "DevOps and CI/CD",
                    "Machine Learning basics"
                }
            };

            return Ok(analysis);
        }

        [HttpPost("suggestions")]
        public ActionResult<object> GetJobSuggestions([FromBody] ResumeData resume)
        {
            var suggestions = new
            {
                MatchedJobs = new List<object>
                {
                    new { Title = "Senior Mobile Developer", Company = "TechCorp", Match = 92 },
                    new { Title = "Full Stack Developer", Company = "Innovation Labs", Match = 88 },
                    new { Title = "React Native Developer", Company = "Mobile Solutions", Match = 95 }
                },
                SkillGaps = new List<string>
                {
                    "Docker containerization",
                    "GraphQL",
                    "Redux state management"
                }
            };

            return Ok(suggestions);
        }
    }
}