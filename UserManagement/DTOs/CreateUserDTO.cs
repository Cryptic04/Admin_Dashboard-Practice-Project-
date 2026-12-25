using System.ComponentModel.DataAnnotations;

namespace UserManagement.DTOs
{
    public class CreateUserDTO
    {
        [Required]
        [StringLength(100)]
        public string FullName {  get; set; }=string.Empty;
        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;
        [Required]
        public string Role {  get; set; } = string.Empty;
    }
}
