// 
import { BookOpen, Heart, Folder, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

interface Resource {
    _id: string;
    title: string;
    description: string;
    category: string;
    tags: string[];
}

function Dashboard() {
    const [stats, setStats] = useState({
        totalResources: 0,
        totalFavourites: 0,
        totalCollections: 0
    });

    const [recentResources, setRecentResources] = useState<Resource[]>([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            const response = await api.get("/api/dashboard/stats");
            console.log(response.data);
            setStats(response.data);

            const resourceresponse = await api.get("/api/resources?limit=3");
            console.log(resourceresponse);
            setRecentResources(resourceresponse.data.resources);
        };

        fetchDashboardData();
    }, []);

    return (
        <div className="min-h-screen p-6 bg-slate-50/80">

            {/* Welcome Section */}
            <div className="mb-8">
                <p className="text-sm font-medium text-indigo-600 mb-2">
                    YOUR PERSONAL WORKSPACE
                </p>

                <h1 className="text-2xl font-bold text-slate-800 mb-2">
                    Welcome back 👋
                </h1>

                <h2 className="text-sm md:text-base text-slate-500">
                    Organize and rediscover your knowledge.
                </h2>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">

                {/* Resources */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-indigo-50 rounded-xl">
                                <BookOpen className="text-indigo-600" size={21} />
                            </div>
                            <p className="font-semibold text-slate-600">Resources</p>
                        </div>
                        <ArrowUpRight size={18} className="text-slate-400" />
                    </div>

                    <h2 className="text-3xl font-bold text-slate-800 mt-5">
                        {stats.totalResources}
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">Total saved resources</p>
                </div>

                {/* Favourites */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-rose-50 rounded-xl">
                                <Heart className="text-rose-500 fill-rose-500" size={21} />
                            </div>
                            <p className="font-semibold text-slate-600">Favourites</p>
                        </div>
                        <ArrowUpRight size={18} className="text-slate-400" />
                    </div>

                    <h2 className="text-3xl font-bold text-slate-800 mt-5">
                        {stats.totalFavourites}
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">Your saved favourites</p>
                </div>

                {/* Collections */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-amber-50 rounded-xl">
                                <Folder className="text-amber-500" size={21} />
                            </div>
                            <p className="font-semibold text-slate-600">Collections</p>
                        </div>
                        <ArrowUpRight size={18} className="text-slate-400" />
                    </div>

                    <h2 className="text-3xl font-bold text-slate-800 mt-5">
                        {stats.totalCollections}
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">Your collections</p>
                </div>

            </div>

            {/* Recent Resources */}
            <section className="mt-10">

                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Recent Resources
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Pick up where you left off.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-3 max-w-5xl">

                    {recentResources.map((resource) => (
                        <Link
                            to={`/resources/${resource._id}`}
                            key={resource._id}
                            className="group bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1 transition-all duration-300 min-h-[180px] flex flex-col"
                        >

                            <div className="flex items-start justify-between gap-3 mb-3">
                                <h2 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">
                                    {resource.title}
                                </h2>

                                <ArrowUpRight
                                    size={18}
                                    className="text-slate-400 group-hover:text-indigo-600 shrink-0 transition-colors"
                                />
                            </div>

                            <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                                {resource.description}
                            </p>

                            <div className="mt-auto pt-4">
                                <span className="inline-block text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                                    {resource.category}
                                </span>

                                <p className="text-xs text-slate-400 mt-3 font-medium line-clamp-1">
                                    {resource.tags.join(" · ")}
                                </p>
                            </div>

                        </Link>
                    ))}

                </div>

                {recentResources.length === 0 && (
                    <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center mt-4">
                        <BookOpen className="mx-auto text-slate-300 mb-3" size={35} />
                        <h3 className="font-semibold text-slate-700">
                            No resources yet
                        </h3>
                        <p className="text-sm text-slate-400 mt-1">
                            Start saving resources to see them here.
                        </p>
                    </div>
                )}

            </section>

        </div>
    );
}

export default Dashboard;
