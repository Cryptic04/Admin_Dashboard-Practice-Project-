using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using UserManagement.DTOs;
using UserManagement.Services;



namespace UserManagement.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin", Policy = "PasswordChanged")]
    public class UsersController : ControllerBase
    {
        private readonly UserServices _userService;

        public UsersController(UserServices userService)
        {
            _userService = userService;
        }
        //GET: api/users
        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            List<UserResponseDto> users = await _userService.GetAllUsersAsync();
            return Ok(users);
        }
        //GET: api/users/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserById(string id)
        {
            UserResponseDto? user = await _userService.GetUserByIdAsync(id);
            if(user== null)
            {
                return NotFound(
                    new
                    {
                        message="User not Found. "
                    }
                    );
            }

            return Ok(user);
        }
        //POST: api/users
        [HttpPost]
        public async Task<IActionResult> CreateUser(CreateUserDTO dto)
        {
            try
            {
                var result = await _userService.CreateUserAsync(dto);

                return CreatedAtAction(nameof(GetUserById),
                    new { id = result.user.Id },
                    new
                    {
                        user = result.user,
                        temporaryPassword = result.TemporaryPassword
                    });

            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new
                {
                    message = ex.Message
                });
            }
        }
        //PUT: api/users/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(string id,UpdateUserDTO dto)
        {
            try
            {
                UserResponseDto? user = await _userService.UpdateUserAsync(id, dto);
                if (user == null)
                {
                    return NotFound(new
                    {
                        message = "User not found."
                    });
                }
                return Ok(user);
            }catch(InvalidOperationException ex)
            {
                return BadRequest(new
                {
                    message = ex.Message
                });
            }
        }
        //DELETE: api/users/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(string id)
        {
            try
            {
                bool deleted = await _userService.DeleteUserAsync(id);
                if (!deleted)
                {
                    return NotFound(new
                    {
                        message = "User not found."
                    });
                }
                return Ok(new
                {
                    message = "User deleted successfully."
                });


            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new
                {
                    message = ex.Message
                });
            }
        }

    }
}
