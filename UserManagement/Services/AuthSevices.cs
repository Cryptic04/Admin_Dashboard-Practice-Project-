using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using System.Globalization;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using UserManagement.DTOs;
using UserManagement.Models;

namespace UserManagement.Services
{
    public class AuthSevices
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IConfiguration _configuration;

        public AuthSevices(UserManager<ApplicationUser> userManager, IConfiguration configuration)
        {
            _userManager = userManager;
            _configuration = configuration;
        }
        public async Task<AuthResponseDto?> LoginAsync(LoginDTO dto)
        {
            ApplicationUser? user = await _userManager.FindByEmailAsync(dto.Email);

            if (user == null)
            {

                return null;
            }
            //Verify password using ASP.NET Identity

            bool passwordValid = await _userManager.CheckPasswordAsync(user, dto.Password);
            if (!passwordValid) return null;
            IList<string> roles = await _userManager.GetRolesAsync(user);
            string role = roles.FirstOrDefault() ?? "Member";


            if (role.Equals("admin", StringComparison.OrdinalIgnoreCase))
            {
                role = "Admin";
            }
                //Read JWT config

                string jwtKey = _configuration["Jwt:Key"]
                ?? throw new InvalidOperationException("JWT key is missing.");

            string issuer = _configuration["Jwt:Issuer"]
                ?? throw new InvalidOperationException("JWT issuer is missing.");

            string audience = _configuration["Jwt:Audience"]
                ?? throw new InvalidOperationException("JWT audience is missing.");

            int expiryMinutes =
                _configuration.GetValue<int>("Jwt:ExpiryMinutes");

            DateTime expiresAt = DateTime.UtcNow.AddMinutes(expiryMinutes);

            //Create Token Claims

            List<Claim> claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id),
                new Claim(ClaimTypes.Name, user.UserName ?? string.Empty),
                new Claim(ClaimTypes.Email, user.Email ?? string.Empty),
                new Claim(ClaimTypes.Role, role),
                new Claim("MustChangePassword",
                    user.MustChangePassword.ToString())

            };
            //We are creating a signing Key
            byte[] keyBytes = Convert.FromBase64String(jwtKey);

            SymmetricSecurityKey securityKey = new SymmetricSecurityKey(keyBytes);
            SigningCredentials credentiials = new SigningCredentials(
                                           securityKey, 
                                           SecurityAlgorithms.HmacSha256
                                           );

            //Now Generate a JWT
            JwtSecurityToken jwtSecurityToken = new JwtSecurityToken(
                 issuer: issuer,
                 audience: audience,
                 claims: claims,
                 expires: expiresAt,
                 signingCredentials: credentiials

                );
            string tokenString = new JwtSecurityTokenHandler().WriteToken(jwtSecurityToken);

            return new AuthResponseDto
            {
                Token = tokenString,
                ExpiresAt=expiresAt,
                User =new UserResponseDto
                {
                    Id=user.Id,
                    FullName=user.FullName,
                    Email=user.Email ?? string.Empty,
                    Role=role,
                    MustChangePassword=user.MustChangePassword
                }
            };

        }
        public async Task<IdentityResult?> ChangePasswordAsync(string userId,ChangePasswordDTO dto)
        {
            ApplicationUser? user = await _userManager.FindByIdAsync(userId);
            if (user == null)
            {
                return null;
            }
            IdentityResult result = await _userManager.ChangePasswordAsync(user, dto.OldPassword, dto.NewPassword);
            if (!result.Succeeded)
            {
                return result;
            }

            user.MustChangePassword = false;
            return await _userManager.UpdateAsync(user);

        }
    }
}
