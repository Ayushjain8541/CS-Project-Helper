import { useState } from "react";
import { login, register } from "../api/auth";
import { useAuth } from "./AuthContext";

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login: saveToken } = useAuth();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (isLogin) {
            const data = await login(email, password);
            saveToken(data.access_token);
        } else {
            await register(email, password);
            const data = await login(email, password);
            saveToken(data.access_token);
        }
    }

    return (
        <div className="max-w-sm mx-auto mt-20 space-y-4">
            <h1 className="text-2xl font-bold">
                {isLogin ? "Login" : "Register"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    className="border p-2 w-full"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                <input
                    className="border p-2 w-full"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                <button className="bg-black text-white px-4 py-2 w-full">
                    {isLogin ? "Login" : "Create Account"}
                </button>
            </form>

            <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm underline"
            >
                {isLogin
                    ? "New user? Create an account"
                    : "Already have an account? Login"}
            </button>
        </div>
    );
}
