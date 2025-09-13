using Microsoft.AspNetCore.Mvc;
using UniternMobileAPI.Models;

namespace UniternMobileAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProfileController : ControllerBase
    {
        private static UserProfile _userProfile = new UserProfile
        {
            Id = 1,
            Name = "John Doe",
            Email = "john.doe@example.com",
            Phone = "+1-555-0123",
            CreatedAt = DateTime.Now.AddMonths(-6)
        };

        [HttpGet]
        public ActionResult<UserProfile> GetProfile()
        {
            return Ok(_userProfile);
        }

        [HttpPut]
        public ActionResult<UserProfile> UpdateProfile([FromBody] UserProfile updatedProfile)
        {
            _userProfile.Name = updatedProfile.Name;
            _userProfile.Email = updatedProfile.Email;
            _userProfile.Phone = updatedProfile.Phone;
            
            return Ok(_userProfile);
        }
    }
}