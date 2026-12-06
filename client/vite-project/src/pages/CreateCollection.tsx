
import { useState } from 'react';
import toast from "react-hot-toast";
import api from '../services/api';
import { FolderPlus, Lock, Globe } from "lucide-react";
import { useNavigate } from "react-router-dom";

function CreateCollection() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [visibility, setVisibility] = useState("");

    const createcollection = async () => {
        if (!title.trim() || !description.trim() || !visibility) {
            toast.error("Please fill in all fields");
            return;
        }

        try {
            const response = await api.post(`/api/v1/collections`, {
                title,
                description,
                visibility
            });

            toast.success("Collection created successfully");

            const collectionId = response.data.collection._id;

            navigate(`/collections/${collectionId}`);

        } catch (error) {
            console.log(error);
            toast.error("Error while creating collection");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/80 p-6">

            {/* Header */}
            <div className="mb-6">
                <p className="text-sm font-medium text-indigo-600 mb-1">
                    ORGANIZE YOUR KNOWLEDGE
                </p>

                <h2 className="font-bold text-2xl text-slate-800">
                    Create Collection
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                    Create a space to organize your saved resources.
                </p>
            </div>

            {/* Form Card */}
            <div className="max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

                {/* Card Heading */}
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-slate-100">
                    <div className="p-3 bg-indigo-50 rounded-xl">
                        <FolderPlus size={23} className="text-indigo-600" />
                    </div>

                    <div>
                        <h3 className="font-semibold text-slate-800">
                            Collection Information
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">
                            Fill in the details below.
                        </p>
                    </div>
                </div>

                {/* Title */}
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Title
                </label>

                <input
                    type="text"
                    placeholder="e.g. Web Development Resources"
                    className="px-3 py-2.5 border border-slate-200 rounded-xl w-full text-sm outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                {/* Description */}
                <label className="block text-sm font-semibold text-slate-700 mt-5 mb-2">
                    Description
                </label>

                <textarea
                    placeholder="What is this collection about?"
                    rows={3}
                    className="px-3 py-2.5 border border-slate-200 rounded-xl w-full text-sm outline-none resize-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                {/* Visibility */}
                <label className="block text-sm font-semibold text-slate-700 mt-5 mb-2">
                    Visibility
                </label>

                <select
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value)}
                    className="px-3 py-2.5 border border-slate-200 rounded-xl w-full text-sm text-slate-600 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all"
                >
                    <option value="">Select Visibility</option>
                    <option value="private">Private</option>
                    <option value="public">Public</option>
                </select>

                {/* Visibility Info */}
                <div className="mt-4 bg-slate-50 rounded-xl p-3 space-y-3">

                    <div className="flex items-center gap-3">
                        <Lock size={17} className="text-slate-500" />
                        <div>
                            <p className="text-sm font-medium text-slate-700">
                                Private
                            </p>
                            <p className="text-xs text-slate-400">
                                Only you can access this collection.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Globe size={17} className="text-emerald-600" />
                        <div>
                            <p className="text-sm font-medium text-slate-700">
                                Public
                            </p>
                            <p className="text-xs text-slate-400">
                                Make this collection publicly accessible.
                            </p>
                        </div>
                    </div>

                </div>

                {/* Create Button */}
                <div className="flex justify-end mt-6 pt-5 border-t border-slate-100">

                    <button
                        onClick={createcollection}
                        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 cursor-pointer rounded-xl text-white text-sm font-medium shadow-sm hover:shadow-md transition-all"
                    >
                        Create Collection
                    </button>

                </div>

            </div>

        </div>
    );
}

export default CreateCollection;
