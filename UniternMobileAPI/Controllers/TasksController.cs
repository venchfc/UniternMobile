using Microsoft.AspNetCore.Mvc;
using UniternMobileAPI.Models;

namespace UniternMobileAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        private static List<TaskItem> _tasks = new List<TaskItem>
        {
            new TaskItem { Id = 1, Title = "Complete project proposal", Description = "Finish the project proposal for the client", IsCompleted = false, CreatedAt = DateTime.Now.AddDays(-2) },
            new TaskItem { Id = 2, Title = "Review team feedback", Description = "Go through feedback from team members", IsCompleted = false, CreatedAt = DateTime.Now.AddDays(-1) },
            new TaskItem { Id = 3, Title = "Team standup meeting", Description = "Daily standup with the development team", IsCompleted = true, CreatedAt = DateTime.Now.AddHours(-4), CompletedAt = DateTime.Now.AddHours(-3) },
            new TaskItem { Id = 4, Title = "Code review", Description = "Review pull requests from team", IsCompleted = true, CreatedAt = DateTime.Now.AddHours(-6), CompletedAt = DateTime.Now.AddHours(-2) }
        };

        [HttpGet]
        public ActionResult<IEnumerable<TaskItem>> GetTasks()
        {
            return Ok(_tasks);
        }

        [HttpGet("{id}")]
        public ActionResult<TaskItem> GetTask(int id)
        {
            var task = _tasks.FirstOrDefault(t => t.Id == id);
            if (task == null)
                return NotFound();

            return Ok(task);
        }

        [HttpPost]
        public ActionResult<TaskItem> CreateTask([FromBody] TaskItem task)
        {
            task.Id = _tasks.Count > 0 ? _tasks.Max(t => t.Id) + 1 : 1;
            task.CreatedAt = DateTime.Now;
            _tasks.Add(task);
            return CreatedAtAction(nameof(GetTask), new { id = task.Id }, task);
        }

        [HttpPut("{id}")]
        public IActionResult UpdateTask(int id, [FromBody] TaskItem updatedTask)
        {
            var task = _tasks.FirstOrDefault(t => t.Id == id);
            if (task == null)
                return NotFound();

            task.Title = updatedTask.Title;
            task.Description = updatedTask.Description;
            task.IsCompleted = updatedTask.IsCompleted;
            
            if (updatedTask.IsCompleted && task.CompletedAt == null)
                task.CompletedAt = DateTime.Now;
            else if (!updatedTask.IsCompleted)
                task.CompletedAt = null;

            return Ok(task);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteTask(int id)
        {
            var task = _tasks.FirstOrDefault(t => t.Id == id);
            if (task == null)
                return NotFound();

            _tasks.Remove(task);
            return NoContent();
        }
    }
}