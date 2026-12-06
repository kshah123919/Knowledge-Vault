
import api from "../services/api";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FolderPen, Lock, Globe } from "lucide-react";

function EditCollection() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [visibility, setVisibility] = useState<"public" | "private">("private");

    let { id } = useParams();

    useEffect(() => {
        const getcollection = async () => {
            const collection = await api.get(`/api/v1/collections/${id}`);
            console.log(collection.data);

            const collectionData = collection.data.collection;

            setTitle(collectionData.title);
            setDescription(collectionData.description);
            setVisibility(collectionData.visibility);
        };

        getcollection();
    }, [id]);

    const handlesubmit = async () => {
        try {
            await api.patch(`/api/v1/collections/${id}`, {
                title: title,
                description: description,
                visibility: visibility
            });

            toast.success("Collection updated successfully");
            navigate("/collections");
        } catch (error) {
            console.log(error);
            toast.error("Error while editing collection");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/80 p-6">

            {/* Form Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-2xl mx-auto mt-5 shadow-sm">

                {/* Header */}
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-slate-100">

                    <div className="p-3 bg-indigo-50 rounded-xl">
                        <FolderPen size={24} className="text-indigo-600" />
                    </div>

                    <div>
                        <h2 className="font-bold text-2xl text-slate-800">
                            Edit Collection
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Update your collection details.
                        </p>
                    </div>

                </div>

                {/* Title */}
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Title
                </label>

                <input
                    value={title}
                    placeholder="Enter collection title"
                    className="px-3 py-2.5 border border-slate-200 rounded-xl w-full text-sm outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all"
                    onChange={(e) => setTitle(e.target.value)}
                />

                {/* Description */}
                <label className="block text-sm font-semibold text-slate-700 mt-5 mb-2">
                    Description
                </label>

                <textarea
                    value={description}
                    rows={4}
                    placeholder="Describe your collection..."
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none resize-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all"
                    onChange={(e) => setDescription(e.target.value)}
                />

                {/* Visibility */}
                <label className="block text-sm font-semibold text-slate-700 mt-5 mb-2">
                    Visibility
                </label>

                <select
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value as "public" | "private")}
                    className="border border-slate-200 rounded-xl px-3 py-2.5 w-full text-sm text-slate-600 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all"
                >
                    <option value="private">Private</option>
                    <option value="public">Public</option>
                </select>

                {/* Visibility Information */}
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

                {/* Buttons */}
                <div className="flex justify-end gap-3 mt-6 pt-5 border-t border-slate-100">

                    <button
                        onClick={() => navigate(`/collections/${id}`)}
                        className="px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handlesubmit}
                        className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-sm transition-colors cursor-pointer"
                    >
                        Save Changes
                    </button>

                </div>

            </div>

        </div>
    );
}

export default EditCollection;
