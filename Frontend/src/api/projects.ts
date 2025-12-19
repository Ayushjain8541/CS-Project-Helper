const API_BASE_URL = "http://localhost:8000";

export interface Project {
    id: number;
    title: string;
    description: string;
    created_at: string;
}

export async function getProjects(): Promise<Project[]> {
    const response = await fetch(`${API_BASE_URL}/projects`);
    return response.json();
}

export async function createProject(data: {
    title: string;
    description: string;
}): Promise<Project> {
    const response = await fetch(`${API_BASE_URL}/projects`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    return response.json();
}
