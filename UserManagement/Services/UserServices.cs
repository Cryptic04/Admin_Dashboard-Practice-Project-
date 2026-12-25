using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;
using System.Text;
using UserManagement.DTOs;
using UserManagement.Models;

namespace UserManagement.Services
{
    public class UserServices
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly string[] _allowedRoles = { "Admin", "Member", "Editor", "Viewer" };
        public UserServices(UserManager<ApplicationUser> userManagement, RoleManager<IdentityRole> roleManager)
        {
            _userManager = userManagement;
            _roleManager = roleManager;
        }

        public  async Task<(UserResponseDto user,string TemporaryPassword)>CreateUserAsync(CreateUserDTO dto)
        {
            ValidateRole(dto.Role);
            await EnsureRoleExistsAsync(dto.Role);
            string temporaryPassword = GeneratePassword();
            ApplicationUser user = new ApplicationUser
            {
                FullName = dto.FullName,
                Email = dto.Email,
                UserName=dto.Email,
                MustChangePassword=true

            };
            IdentityResult result=await _userManager.CreateAsync(user, temporaryPassword);
            if (!result.Succeeded)
            {
                throw new InvalidOperationException(GetErrors(result));
            }
            IdentityResult roleResult= await _userManager.AddToRoleAsync(user,dto.Role);
            if (!roleResult.Succeeded)
            {
                await _userManager.DeleteAsync(user);
                throw new InvalidOperationException(GetErrors(roleResult));

            }
            UserResponseDto response = await MapToResponseDtoAsync(user);
            return (response, temporaryPassword);
        }

        //LLets Get All users
        public async Task<List<UserResponseDto>> GetAllUsersAsync()
        {
            List<ApplicationUser> users = await _userManager.Users.ToListAsync();
            List<UserResponseDto> userList = new List<UserResponseDto>();
            foreach (var user in users)
            {
                UserResponseDto dto = await MapToResponseDtoAsync(user);

                userList.Add(dto);
            }
            return userList;
        }

        //Get Users by id 
        public async Task<UserResponseDto?> GetUserByIdAsync(string id)
        {
            ApplicationUser? user = await _userManager.FindByIdAsync(id);
            if (user == null)
                return null;
            return await MapToResponseDtoAsync(user);
        }

        //Update a user
        public async Task<UserResponseDto?> UpdateUserAsync(string id, UpdateUserDTO userDto)
        {
            ApplicationUser? user = await _userManager.FindByIdAsync(id);

            if (user == null)
            {
                return null;
            }

            ValidateRole(userDto.Role);
            await EnsureRoleExistsAsync(userDto.Role);
            user.FullName = userDto.FullName;
            user.Email = userDto.Email;
            user.UserName = userDto.Email;

            IdentityResult updateResult = await _userManager.UpdateAsync(user);
            if (!updateResult.Succeeded)
            {
                throw new InvalidOperationException(
                    GetErrors(updateResult)
                );
            }
            IList<string> currentRoles = await _userManager.GetRolesAsync(user);
            //Add a role to user roles
            if (!currentRoles.Contains(userDto.Role))
            {
                IdentityResult addRoleResult = await _userManager.AddToRoleAsync(user, userDto.Role);
                if (!addRoleResult.Succeeded)
                {
                    throw new InvalidOperationException(
                        GetErrors(updateResult)
                    );
                }
            }
            //Remove all other roless besides one recently added
            foreach(string role in currentRoles)
            {
                if (role != userDto.Role)
                {
                    IdentityResult removeRoleResult = await _userManager.RemoveFromRoleAsync(user, role);

                    if (!removeRoleResult.Succeeded)
                    {
                        throw new InvalidOperationException(
                            GetErrors(updateResult)
                        );
                    }
                }
                
            }
            return await MapToResponseDtoAsync(user);

        }

        //Deleting  a user
        public async Task<bool> DeleteUserAsync(string id)
        {
            ApplicationUser? user = await _userManager.FindByIdAsync(id);

            if (user == null)
            {
                return false;
            }

            IdentityResult result = await _userManager.DeleteAsync(user);

            if (!result.Succeeded)
            {
                throw new InvalidOperationException(GetErrors(result));
            }

            return true;

        }

        private async Task<UserResponseDto> MapToResponseDtoAsync(ApplicationUser user)
        {
            IList<string> roles = await _userManager.GetRolesAsync(user);
            return new UserResponseDto
            {
                Email = user.Email ?? string.Empty,
                Id = user.Id,
                FullName = user.FullName,
                Role = roles.FirstOrDefault() ?? string.Empty,
                MustChangePassword = user.MustChangePassword
            };
        }

        private string? GetErrors(IdentityResult result)
        {

            StringBuilder errors = new StringBuilder();

            foreach (IdentityError error in result.Errors)
            {
                errors.AppendLine(error.Description);
            }

            return errors.ToString();
        }

        private string GeneratePassword()
        {
            const string upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
            const string lower = "abcdefghijkmnopqrstuvwxyz";
            const string digits = "23456789";
            const string special = "!@#$%^&*";

            string allCharacters = upper + lower + digits + special;

            char[] password = new char[16];

            password[0] = upper[RandomNumberGenerator.GetInt32(upper.Length)];
            password[1] = lower[RandomNumberGenerator.GetInt32(lower.Length)];
            password[2] = digits[RandomNumberGenerator.GetInt32(digits.Length)];
            password[3] = special[RandomNumberGenerator.GetInt32(special.Length)];

            for (int i = 4; i < password.Length; i++)
            {
                password[i] = allCharacters[
                    RandomNumberGenerator.GetInt32(allCharacters.Length)
                ];
            }

            // Shuffle the password characters.
            for (int i = password.Length - 1; i > 0; i--)
            {
                int j = RandomNumberGenerator.GetInt32(i + 1);

                char temporary = password[i];
                password[i] = password[j];
                password[j] = temporary;
            }

            return new string(password);
        }

        private async Task EnsureRoleExistsAsync(string role)
        {

            if (await _roleManager.RoleExistsAsync(role)) return;
            IdentityResult roleResult = await _roleManager.CreateAsync(new IdentityRole(role));
            if (!roleResult.Succeeded)
            {
                throw new InvalidOperationException(GetErrors(roleResult));
            }

        }

        private void ValidateRole(string role)
        {
            if (!_allowedRoles.Contains(role, StringComparer.OrdinalIgnoreCase))
            {
                throw new InvalidOperationException("Invalid user role.");
            }
        }
    }
}
