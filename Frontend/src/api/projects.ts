const API_BASE_URL = "http://localhost:8000";

export interface Project {
    id: number;
    title: string;
    description: string;
    created_at: string;
}

export async function getProjects(token:string): Promise<Project[]> {
    const res = await fetch(`${API_BASE_URL}/projects`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch projects");
    }

    return res.json()
}

export async function createProject(data: {
    title: string;
    description: string; }, token: string): Promise<Project> {
    const response = await fetch(`${API_BASE_URL}/projects`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error("Failed to create project");
    }

    return response.json();
}

