/*
 * Authors: Yassine Ouzzi and Julian Knight-Alvarez
 * Date: December 8, 2026
 * Description:
 * This page provides an administrator-only dashboard.
 * Administrators can add, edit and delete animal records.
 * REST API requests communicate with the Supabase database.
 * Authentication tokens verify administrator permissions.
 * React hooks manage forms, animal records and feedback.
 */

"use client";

import { useContext, useEffect, useState } from "react";
import type { FormEvent } from "react";
import ProtectedPage from "@/components/ProtectedPage";
import { AuthContext } from "@/components/AuthProvider";

type AnimalInput = {
    name: string;
    category: string;
    habitat: string;
    diet: string;
    conservation_status: string;
    image: string;
    description: string;
};

type Animal = AnimalInput & {
    id: number;
};

const emptyForm: AnimalInput = {
    name: "",
    category: "Mammals",
    habitat: "",
    diet: "",
    conservation_status: "Not listed",
    image: "",
    description: "",
};

function AdminDashboard() {
    const { session } = useContext(AuthContext);

    const [animals, setAnimals] = useState<Animal[]>([]);
    const [form, setForm] = useState<AnimalInput>(emptyForm);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Retrieve animals when the dashboard opens
    useEffect(() => {
        const controller = new AbortController();

        async function loadAnimals() {
            try {
                const response = await fetch("/api/animals", {
                    signal: controller.signal,
                    cache: "no-store",
                });

                if (!response.ok) {
                    throw new Error("Unable to load animals.");
                }

                const data = await response.json();
                setAnimals(data);

            } catch {
                if (!controller.signal.aborted) {
                    setError("Unable to load animals.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadAnimals();

        return () => controller.abort();
    }, []);

    // Update individual form fields
    function updateField(
        field: keyof AnimalInput,
        value: string
    ) {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    // Reset the animal form
    function resetForm() {
        setForm(emptyForm);
        setEditingId(null);
    }

    // Add or update an animal
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!session?.access_token || saving) return;

        setSaving(true);
        setError("");
        setMessage("");

        try {
            const url = editingId === null
                ? "/api/animals"
                : `/api/animals/${editingId}`;

            const response = await fetch(url, {
                method: editingId === null ? "POST" : "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${session.access_token}`,
                },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to save animal.");
            }

            if (editingId === null) {
                setAnimals((previous) => [...previous, data]);
                setMessage("Animal added successfully!");
            } else {
                setAnimals((previous) =>
                    previous.map((animal) =>
                        animal.id === editingId ? data : animal
                    )
                );

                setMessage("Animal updated successfully!");
            }

            resetForm();

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setSaving(false);
        }
    }

    // Populate the form with an existing animal
    function handleEdit(animal: Animal) {
        setEditingId(animal.id);

        setForm({
            name: animal.name,
            category: animal.category,
            habitat: animal.habitat,
            diet: animal.diet,
            conservation_status:
                animal.conservation_status || "Not listed",
            image: animal.image,
            description: animal.description,
        });

        setError("");
        setMessage("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }

    // Delete an animal after confirmation
    async function handleDelete(animal: Animal) {
        if (!session?.access_token || saving) return;

        const confirmed = window.confirm(
            `Are you sure you want to delete ${animal.name}?`
        );

        if (!confirmed) return;

        setSaving(true);
        setError("");
        setMessage("");

        try {
            const response = await fetch(
                `/api/animals/${animal.id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${session.access_token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Unable to delete animal."
                );
            }

            setAnimals((previous) =>
                previous.filter((item) => item.id !== animal.id)
            );

            if (editingId === animal.id) {
                resetForm();
            }

            setMessage("Animal deleted successfully!");

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setSaving(false);
        }
    }

    const inputStyle =
        "w-full border border-[#A3AD85] rounded-lg px-4 py-3 bg-[#F8F7F0] outline-none focus:ring-2 focus:ring-[#87966A]";

    return (
        <div>

            {/* Dashboard heading */}
            <section className="bg-[#D5DCC4] px-6 py-16 text-center">

                <p className="uppercase tracking-[4px] text-sm mb-4">
                    Administrator Access
                </p>

                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Admin Dashboard
                </h1>

                <p className="text-[#65734B] text-lg">
                    Manage the ZooViewer animal directory.
                </p>

            </section>

            <section className="max-w-7xl mx-auto px-6 py-12">

                {/* Dashboard statistics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">

                    {[
                        {
                            label: "Total Animals",
                            value: animals.length,
                        },
                        {
                            label: "Mammals",
                            value: animals.filter(
                                (animal) => animal.category === "Mammals"
                            ).length,
                        },
                        {
                            label: "Birds",
                            value: animals.filter(
                                (animal) => animal.category === "Birds"
                            ).length,
                        },
                        {
                            label: "Reptiles",
                            value: animals.filter(
                                (animal) => animal.category === "Reptiles"
                            ).length,
                        },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="bg-white rounded-xl shadow-sm p-6"
                        >
                            <p className="text-[#65734B] mb-2">
                                {stat.label}
                            </p>

                            <h2 className="text-3xl font-bold">
                                {stat.value}
                            </h2>
                        </div>
                    ))}

                </div>

                {/* Success and error messages */}
                {message && (
                    <div
                        role="status"
                        className="bg-green-100 text-green-800 rounded-lg p-4 mb-6"
                    >
                        {message}
                    </div>
                )}

                {error && (
                    <div
                        role="alert"
                        className="bg-red-100 text-red-800 rounded-lg p-4 mb-6"
                    >
                        {error}
                    </div>
                )}

                {/* Add and edit animal form */}
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-12">

                    <h2 className="text-2xl font-bold mb-6">
                        {editingId === null
                            ? "Add New Animal"
                            : "Edit Animal"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <fieldset disabled={saving}>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <label>
                                    <span className="block font-medium mb-2">
                                        Animal Name
                                    </span>

                                    <input
                                        required
                                        value={form.name}
                                        onChange={(e) =>
                                            updateField("name", e.target.value)
                                        }
                                        placeholder="Enter animal name"
                                        className={inputStyle}
                                    />
                                </label>

                                <label>
                                    <span className="block font-medium mb-2">
                                        Category
                                    </span>

                                    <select
                                        value={form.category}
                                        onChange={(e) =>
                                            updateField("category", e.target.value)
                                        }
                                        className={inputStyle}
                                    >
                                        <option>Mammals</option>
                                        <option>Birds</option>
                                        <option>Reptiles</option>
                                    </select>
                                </label>

                                <label>
                                    <span className="block font-medium mb-2">
                                        Habitat
                                    </span>

                                    <input
                                        required
                                        value={form.habitat}
                                        onChange={(e) =>
                                            updateField("habitat", e.target.value)
                                        }
                                        placeholder="Enter habitat"
                                        className={inputStyle}
                                    />
                                </label>

                                <label>
                                    <span className="block font-medium mb-2">
                                        Diet
                                    </span>

                                    <input
                                        required
                                        value={form.diet}
                                        onChange={(e) =>
                                            updateField("diet", e.target.value)
                                        }
                                        placeholder="Enter diet"
                                        className={inputStyle}
                                    />
                                </label>

                                <label>
                                    <span className="block font-medium mb-2">
                                        Conservation Status
                                    </span>

                                    <input
                                        required
                                        value={form.conservation_status}
                                        onChange={(e) =>
                                            updateField(
                                                "conservation_status",
                                                e.target.value
                                            )
                                        }
                                        className={inputStyle}
                                    />
                                </label>

                                <label>
                                    <span className="block font-medium mb-2">
                                        Image Path
                                    </span>

                                    <input
                                        required
                                        value={form.image}
                                        onChange={(e) =>
                                            updateField("image", e.target.value)
                                        }
                                        placeholder="/images/Tiger.jpg"
                                        className={inputStyle}
                                    />
                                </label>

                            </div>

                            <label className="block mt-6">

                                <span className="block font-medium mb-2">
                                    Description
                                </span>

                                <textarea
                                    required
                                    rows={5}
                                    value={form.description}
                                    onChange={(e) =>
                                        updateField(
                                            "description",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter animal description"
                                    className={inputStyle}
                                />

                            </label>

                            <div className="flex flex-wrap gap-4 mt-6">

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="bg-[#65734B] text-white px-8 py-3 rounded-lg hover:bg-[#53603D] disabled:opacity-50 transition"
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingId === null
                                            ? "Add Animal"
                                            : "Save Changes"}
                                </button>

                                {editingId !== null && (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="bg-[#D5DCC4] px-8 py-3 rounded-lg"
                                    >
                                        Cancel
                                    </button>
                                )}

                            </div>

                        </fieldset>

                    </form>

                </div>

                {/* Existing animal records */}
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8">

                    <h2 className="text-2xl font-bold mb-6">
                        Manage Animals
                    </h2>

                    {loading ? (

                        <p className="text-center py-10">
                            Loading animals...
                        </p>

                    ) : animals.length === 0 ? (

                        <p className="text-center py-10">
                            No animals to display.
                        </p>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-[#D5DCC4]">

                                    <tr>
                                        <th className="p-4">Name</th>
                                        <th className="p-4">Category</th>
                                        <th className="p-4">Diet</th>
                                        <th className="p-4">Actions</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {animals.map((animal) => (
                                        <tr
                                            key={animal.id}
                                            className="border-b border-gray-200"
                                        >

                                            <td className="p-4 font-medium">
                                                {animal.name}
                                            </td>

                                            <td className="p-4">
                                                {animal.category}
                                            </td>

                                            <td className="p-4">
                                                {animal.diet}
                                            </td>

                                            <td className="p-4">

                                                <div className="flex gap-3">

                                                    <button
                                                        disabled={saving}
                                                        onClick={() =>
                                                            handleEdit(animal)
                                                        }
                                                        className="bg-[#D5DCC4] px-4 py-2 rounded-lg hover:bg-[#A3AD85] disabled:opacity-50"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        disabled={saving}
                                                        onClick={() =>
                                                            handleDelete(animal)
                                                        }
                                                        className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 disabled:opacity-50"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>
                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </section>

        </div>
    );
}

// Restrict dashboard access to administrators
export default function AdminPage() {
    return (
        <ProtectedPage adminOnly>
            <AdminDashboard />
        </ProtectedPage>
    );
}