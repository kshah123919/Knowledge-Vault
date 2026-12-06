
import api from "../services/api";
import { useState, useEffect } from "react";
import { Plus, Folder, Lock, Globe, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Collections {
    _id: string,
    title: string,
    description: string,
    resources: string[];
    visibility: "public" | "private";
}

function Collections() {
    const [collections, setCollections] = useState<Collections[]>([]);

    useEffect(() => {
        const getCollections = async () => {
            const collection = await api.get(`/api/v1/collections`);
            console.log(collection.data);
            setCollections(collection.data.collections);
        };

        getCollections();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50/80 p-6">

            {/* Header */}
            <div className="flex items-center justify-between gap-3 mb-2">

                <div>
                    <p className="text-sm font-medium text-indigo-600 mb-1">
                        YOUR ORGANIZED KNOWLEDGE
                    </p>

                    <h2 className="font-bold text-2xl text-slate-800">
                        Collections
                    </h2>
                </div>

                <Link
                    to="/collections/add"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl cursor-pointer flex items-center gap-2 shadow-sm hover:shadow-md transition-all duration-200 text-sm font-medium"
                >
                    <Plus size={19} />
                    Create Collection
                </Link>

            </div>

            <p className="text-sm text-slate-500 mb-7">
                Group and organize your saved resources in one place.
            </p>

            {/* Collections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                {collections.length > 0 ? (
                    collections.map((collection) => (

                        <div
                            key={collection._id}
                            className="group bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1 transition-all duration-300"
                        >

                            {/* Card Header */}
                            <div className="flex items-center justify-between mb-5">

                                <div className="p-3 bg-amber-50 rounded-xl">
                                    <Folder
                                        className="text-amber-500"
                                        size={24}
                                    />
                                </div>

                                <Link
                                    to={`/collections/${collection._id}`}
                                    className="p-2 rounded-lg hover:bg-indigo-50 transition-colors"
                                >
                                    <ArrowUpRight
                                        size={19}
                                        className="text-slate-400 group-hover:text-indigo-600 transition-colors"
                                    />
                                </Link>

                            </div>

                            {/* Title */}
                            <Link to={`/collections/${collection._id}`}>
                                <h3 className="font-bold text-lg text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">
                                    {collection.title}
                                </h3>
                            </Link>

                            {/* Description */}
                            <p className="text-sm text-slate-500 mt-2 min-h-[40px] line-clamp-2 leading-relaxed">
                                {collection.description}
                            </p>

                            {/* Divider */}
                            <div className="border-t border-slate-100 my-4"></div>

                            {/* Footer */}
                            <div className="flex items-center justify-between gap-2">

                                <div className="flex items-center gap-2 text-slate-500">
                                    <Folder size={16} className="text-indigo-500" />
                                    <span className="text-sm font-medium">
                                        {collection.resources.length} Resources
                                    </span>
                                </div>

                                <span
                                    className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ${
                                        collection.visibility === "public"
                                            ? "bg-emerald-50 text-emerald-700"
                                            : "bg-slate-100 text-slate-600"
                                    }`}
                                >
                                    {collection.visibility === "public" ? (
                                        <Globe size={13} />
                                    ) : (
                                        <Lock size={13} />
                                    )}

                                    {collection.visibility}
                                </span>

                            </div>

                        </div>

                    ))
                ) : (

                    <div className="col-span-full bg-white border border-dashed border-slate-300 rounded-2xl py-14 px-5 text-center">

                        <div className="bg-amber-50 p-4 rounded-2xl inline-flex mb-4">
                            <Folder size={32} className="text-amber-500" />
                        </div>

                        <h3 className="font-bold text-slate-700 text-lg">
                            No collections yet
                        </h3>

                        <p className="text-sm text-slate-400 mt-2 mb-5">
                            Create your first collection to organize your resources.
                        </p>

                        <Link
                            to="/collections/add"
                            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                        >
                            <Plus size={17} />
                            Create Collection
                        </Link>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Collections;
