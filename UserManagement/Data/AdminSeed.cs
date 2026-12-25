using Microsoft.AspNetCore.Identity;
using UserManagement.Models;

namespace UserManagement.Data
{
    public class AdminSeed
    {

        public static async Task SeedAdminAsync(IServiceProvider services)
        {
            UserManager<ApplicationUser> userManager =
                services.GetRequiredService<UserManager<ApplicationUser>>();

            RoleManager<IdentityRole> roleManager =
                services.GetRequiredService<RoleManager<IdentityRole>>();

            IConfiguration configuration =
                services.GetRequiredService<IConfiguration>();

            // Read Admin credentials from User Secrets.
            string fullName = configuration["AdminBootstrap:FullName"]
                ?? throw new InvalidOperationException("Admin name is missing.");

            string email = configuration["AdminBootstrap:Email"]
                ?? throw new InvalidOperationException("Admin email is missing.");

            string password = configuration["AdminBootstrap:Password"]
                ?? throw new InvalidOperationException("Admin password is missing.");

           
            if (!await roleManager.RoleExistsAsync("Admin"))
            {
                IdentityResult roleResult =
                    await roleManager.CreateAsync(new IdentityRole("Admin"));

                if (!roleResult.Succeeded)
                {
                    throw new InvalidOperationException(
                        string.Join(", ", roleResult.Errors.Select(e => e.Description))
                    );
                }
            }

           
            ApplicationUser? admin =
                await userManager.FindByEmailAsync(email);

            if (admin == null)
            {
                admin = new ApplicationUser
                {
                    FullName = fullName,
                    UserName = email,
                    Email = email,
                    EmailConfirmed = true,
                    MustChangePassword = false
                };

                IdentityResult createResult =
                    await userManager.CreateAsync(admin, password);

                if (!createResult.Succeeded)
                {
                    throw new InvalidOperationException(
                        string.Join(", ", createResult.Errors.Select(e => e.Description))
                    );
                }
            }

            
            if (!await userManager.IsInRoleAsync(admin, "Admin"))
            {
                IdentityResult assignResult =
                    await userManager.AddToRoleAsync(admin, "Admin");

                if (!assignResult.Succeeded)
                {
                    throw new InvalidOperationException(
                        string.Join(", ", assignResult.Errors.Select(e => e.Description))
                    );
                }
            }
        }
    }
}
