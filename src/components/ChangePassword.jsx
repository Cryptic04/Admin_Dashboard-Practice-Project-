
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function ChangePassword() {
    const { logout } = useAuth();

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (newPassword !== confirmPassword) {
            setError("The new passwords do not match.");
            return;
        }

        if (newPassword.length < 8) {
            setError("Your new password must be at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            const response = await api.post("/Auth/change-password", {
                oldPassword: oldPassword,
                newPassword: newPassword,
                confirmPassword: confirmPassword
            });

            alert(response.data.message);

            // The current JWT still contains the old password status.
            // Log out so the user can obtain a fresh JWT.
            logout();
        }
        catch (error) {
            console.error("Change Password Error:", error);

            if (error.response?.data?.errors) {
                setError(error.response.data.errors.join(" "));
            }
            else if (error.response?.data?.message) {
                setError(error.response.data.message);
            }
            else {
                setError("Unable to change your password. Please try again.");
            }
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Change Password</h2>
                <p>You must change your temporary password before continuing.</p>

                {error && (
                    <p className="login-error">{error}</p>
                )}

                <div>
                    <label>Current Password</label>
                    <input
                        type="password"
                        value={oldPassword}
                        onChange={(event) => setOldPassword(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>New Password</label>
                    <input
                        type="password"
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Confirm New Password</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        required
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Changing Password..." : "Change Password"}
                </button>
            </form>
        </div>
    );
}

export default ChangePassword;
