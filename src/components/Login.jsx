
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import './Login.css'

function Login() {

    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login(email, password);
        }
        catch (error) {
            if (error.response) {
                setError(
                    error.response.data.message ||
                    "Invalid email or password."
                );
            }
            else {
                setError("Unable to connect to the server.");
            }
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>

                <h2>User Management</h2>
                <p>Sign in to continue</p>

                {error && (
                    <p className="login-error">{error}</p>
                )}

                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Signing in..." : "Login"}
                </button>

            </form>
        </div>
    );
}

export default Login;
