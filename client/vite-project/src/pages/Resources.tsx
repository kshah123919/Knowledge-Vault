
import { useState, useEffect } from "react";
import api from "../services/api";
import { Heart, MoreHorizontal, Search, Plus, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

interface Resource {
    _id: string;
    title: string;
    description: string;
    category: string;
    createdAt: string;
    tags: string[];
    favourite: boolean;
}

function Resources() {
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("Latest");
    const [resources, setresources] = useState<Resource[]>([]);
    const [category, setCategory] = useState("All Categories");

    useEffect(() => {
        const getAllResoueces = async () => {
            const getAllresource = await api.get(`/api/resources`);
            console.log(getAllresource.data);
            setresources(getAllresource.data.resources);
        };

        getAllResoueces();
    }, []);

    const handleFavourite = async (resourceId: string) => {
        try {
            const response = await api.patch(`/api/resources/${resourceId}/favourite`);
            console.log("FAVOURITE RESPONSE:", response.data);

            setresources((prev) =>
                prev.map((resource) =>
                    resource._id === resourceId ? response.data.resource : resource
                )
            );

            toast.success("Favourite updated successfully");
        } catch (error) {
            console.log(error);
            toast.error("Failed to update favourite");
        }
    };

    const filteredResources = resources
        .filter((resource) =>
            resource.title.toLowerCase().includes(search.toLowerCase()) &&
            (category === "All Categories" || resource.category === category)
        )
        .sort((a, b) => {
            if (sort === "Latest") {
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }
            if (sort === "Oldest") {
                return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
            }
            if (sort === "A-Z") {
                return a.title.localeCompare(b.title);
            }
            if (sort === "Z-A") {
                return b.title.localeCompare(a.title);
            }
            return 0;
        });

    return (
        <div className="min-h-screen bg-slate-50/80 p-6">

            {/* Header */}
            <div className="flex justify-between items-center gap-3 mb-2">
                <div>
                    <p className="text-sm font-medium text-indigo-600 mb-1">
                        YOUR KNOWLEDGE LIBRARY
                    </p>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Resources
                    </h1>
                </div>

                <Link
                    to="/resources/add"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-sm hover:shadow-md transition-all duration-200 text-sm font-medium"
                >
                    <Plus size={19} />
                    Add Resource
                </Link>
            </div>

            <h2 className="text-sm text-slate-500 mb-6">
                All your saved resources in one place.
            </h2>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-3 mb-5">

                <div className="relative w-full md:w-1/2">
                    <Search
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search resources..."
                        type="text"
                        className="bg-white border border-slate-200 rounded-xl w-full px-3 py-2.5 pl-10 text-sm outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all"
                    />
                </div>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-600 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400"
                >
                    <option>All Categories</option>
                    <option>DSA</option>
                    <option>Web Development</option>
                    <option>Programming</option>
                    <option>Database</option>
                    <option>Other</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-600 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400"
                >
                    <option>Latest</option>
                    <option>Oldest</option>
                    <option>A-Z</option>
                    <option>Z-A</option>
                </select>

            </div>

            {/* Resources List */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                {/* List Header */}
                <div className="hidden md:flex items-center justify-between px-5 py-3 bg-slate-50 border-b border-slate-200">
                    <p className="w-1/3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Resource
                    </p>
                    <p className="w-1/5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Tags
                    </p>
                    <p className="w-1/5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Category
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Actions
                    </p>
                </div>

                {filteredResources.length > 0 ? (
                    filteredResources.map((resource) => (

                        <div
                            key={resource._id}
                            className="flex items-center justify-between border-b border-slate-100 last:border-0 p-4 md:px-5 gap-3 hover:bg-indigo-50/30 transition-colors duration-200"
                        >

                            {/* Resource Title */}
                            <Link
                                to={`/resources/${resource._id}`}
                                className="w-1/3 min-w-0"
                            >
                                <h3 className="font-semibold text-sm md:text-base text-slate-800 hover:text-indigo-600 transition-colors line-clamp-1">
                                    {resource.title}
                                </h3>
                                <p className="text-xs md:text-sm text-slate-500 mt-1 line-clamp-2">
                                    {resource.description}
                                </p>
                            </Link>

                            {/* Tags */}
                            <div className="w-1/5 min-w-0 hidden md:block">
                                <p className="text-sm text-slate-500 line-clamp-2">
                                    {resource.tags.join(", ")}
                                </p>
                            </div>

                            {/* Category */}
                            <div className="w-1/5 hidden md:block">
                                <span className="inline-block text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">
                                    {resource.category}
                                </span>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-3">

                                <button
                                    onClick={() => handleFavourite(resource._id)}
                                    className="p-2 rounded-lg hover:bg-rose-50 transition-colors"
                                    title="Toggle favourite"
                                >
                                    <Heart
                                        size={19}
                                        className={`transition-colors ${
                                            resource.favourite
                                                ? "fill-rose-500 text-rose-500"
                                                : "text-slate-400 hover:text-rose-500"
                                        }`}
                                    />
                                </button>

                                <Link
                                    to={`/resources/${resource._id}`}
                                    className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                                    title="View resource"
                                >
                                    <MoreHorizontal size={20} className="text-slate-500" />
                                </Link>

                            </div>

                        </div>

                    ))
                ) : (

                    <div className="text-center py-14 px-5">
                        <BookOpen
                            size={38}
                            className="mx-auto text-slate-300 mb-3"
                        />
                        <h3 className="font-semibold text-slate-700">
                            No resources found
                        </h3>
                        <p className="text-sm text-slate-400 mt-1">
                            Try changing your search or category filters.
                        </p>
                    </div>

                )}

            </div>

            {/* Results Count */}
            <p className="text-xs text-slate-400 mt-4">
                Showing {filteredResources.length} of {resources.length} resources
            </p>

        </div>
    );
}

export default Resources;
