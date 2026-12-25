using System.ComponentModel.DataAnnotations;

namespace UserManagement.DTOs
{
    public class UserResponseDto
    {
        public string Id { get; set; } = string.Empty;
        
        public string FullName { get; set; } = string.Empty;
       
        public string Email { get; set; } = string.Empty;
       
        public string Role { get; set; } = string.Empty;
        public bool MustChangePassword {  get; set; }

    }
}
