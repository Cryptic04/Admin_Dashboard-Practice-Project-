using System.ComponentModel.DataAnnotations;

namespace UserManagement.DTOs
{
    public class ChangePasswordDTO
    {
        [Required]
        public string OldPassword { get; set; } = string.Empty;
        [Required]
        [MinLength(8)]
        public string NewPassword { get; set; }= string.Empty;
        [Required]
        [Compare("NewPassword")]
        public string ConfirmPassWord {  get; set; } = string.Empty;

    }
}
