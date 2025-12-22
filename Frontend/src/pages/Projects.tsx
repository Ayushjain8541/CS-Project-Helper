import { useEffect, useState } from "react";
import { getProjects } from "../api/projects";
import type { Project } from "../api/projects";
import ProjectForm from "../Components/ProjectForm";
import { useAuth } from "../auth/AuthContext";

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const { token } = useAuth();

    async function loadProjects() {
        if (!token) return;
        const data = await getProjects(token);
        setProjects(data);
    }

    useEffect(() => {
        loadProjects();
    }, [token]);

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-2xl mx-auto space-y-8">
                {token && <ProjectForm onProjectCreated={loadProjects} />}

                <div>
                    <h2 className="text-xl font-semibold mb-4">Projects</h2>

                    <ul className="space-y-3">
                        {projects.map((p) => (
                            <li
                                key={p.id}
                                className="bg-white p-4 rounded shadow"
                            >
                                <div className="font-medium">{p.title}</div>
                                <div className="text-gray-600 text-sm">
                                    {p.description}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
