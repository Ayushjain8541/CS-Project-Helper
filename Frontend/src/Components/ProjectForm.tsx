import { useState } from "react";
import { createProject } from "../api/projects";

interface Props {
    onProjectCreated: () => void;
}

export default function ProjectForm({ onProjectCreated }: Props) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        await createProject({ title, description });
        setTitle("");
        setDescription("");
        onProjectCreated();
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow space-y-4"
        >
            <h1 className="text-3xl font-semibold">Create Project</h1>

            <input
                className="w-full border rounded px-3 py-2"
                placeholder="Project title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                className="w-full border rounded px-3 py-2"
                placeholder="Project description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
                Create
            </button>
        </form>
    );
}
