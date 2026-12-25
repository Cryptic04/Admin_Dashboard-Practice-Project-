using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using UserManagement.DTOs;
using UserManagement.Services;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace UserManagement.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AuthSevices _authSevices;

        public AuthController(AuthSevices authSevices)
        {
            _authSevices = authSevices;
        }
        [AllowAnonymous]
        [HttpPost("login")]

        public async Task<IActionResult> Login(LoginDTO dto)
        {
            AuthResponseDto? result = await _authSevices.LoginAsync(dto);
            if (result == null)
            {
                return Unauthorized(new
                {
                    message = "Invalid email or password."
                });
            }

            return Ok(result);
        }
        [Authorize]
        [HttpPost("change-password")]
        public async Task<IActionResult> ChangePassword(ChangePasswordDTO dto)
        {
            string? userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userId == null)
            {
                return Unauthorized();
            }
            IdentityResult? result = await _authSevices.ChangePasswordAsync(userId, dto);

            if (result == null)
            {
                return NotFound(new
                {
                    message = "User not found."
                });
            }

            if (!result.Succeeded)
            {
                return BadRequest(new
                {
                    errors = result.Errors.Select(error => error.Description)
                });
            }

            return Ok(new
            {
                message = "Password changed successfully."
            });

        }

    }
}
