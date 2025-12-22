import Projects from "./pages/Projects";
import { useAuth } from "./auth/AuthContext";
import AuthPage from "./auth/AuthPage";


export default function App() {
    const { token, logout } = useAuth();

    if (!token) {
        return <AuthPage />;
    }

    return (
        <div>
            <button
                onClick={logout}
                className="absolute top-4 right-4 underline"
            >
                Logout
            </button>

            <Projects />
        </div>
    );
}
