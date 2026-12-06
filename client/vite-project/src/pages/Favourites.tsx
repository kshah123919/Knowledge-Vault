
import { useState, useEffect } from "react";
import api from "../services/api";
import { Heart, MoreHorizontal, Bookmark } from "lucide-react";
import toast from "react-hot-toast";

interface Resource {
  _id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
}

function Favourites() {
  const [favourite, setFavourite] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAllFavourite = async () => {
      try {
        const getAllFavourites = await api.get("/api/resources/favourites");
        setFavourite(getAllFavourites.data.resources);
      } catch (error) {
        toast.error("Unable to load favourite resources");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getAllFavourite();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/80 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-50 text-rose-500 rounded-xl">
              <Heart size={23} className="fill-rose-500" />
            </div>

            <div>
              <h1 className="font-bold text-2xl text-slate-800">
                Favourites
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Your favourite learning resources, all in one place.
              </p>
            </div>
          </div>
        </div>

        {/* Favourite Count */}
        {!loading && favourite.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-slate-700">
                {favourite.length}
              </span>{" "}
              saved {favourite.length === 1 ? "resource" : "resources"}
            </p>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-slate-500 text-sm">
              Loading your favourites...
            </p>
          </div>
        ) : favourite.length === 0 ? (

          /* Empty State */
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <div className="w-14 h-14 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart size={26} />
            </div>

            <h3 className="text-lg font-semibold text-slate-800">
              No favourites yet
            </h3>

            <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">
              Resources you mark as favourite will appear here.
              Start saving the resources you want to revisit!
            </p>
          </div>

        ) : (

          /* Favourite Resources */
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

            {/* Table Header - Desktop */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wide">
              <p className="col-span-3">Resource</p>
              <p className="col-span-4">Description</p>
              <p className="col-span-2">Tags</p>
              <p className="col-span-2">Category</p>
              <p className="col-span-1 text-center">Action</p>
            </div>

            {favourite.map((resource) => (
              <div
                key={resource._id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 py-4 border-b border-slate-100 last:border-b-0 hover:bg-slate-50/70 transition items-center"
              >
                {/* Title */}
                <div className="md:col-span-3">
                  <div className="flex items-center gap-2">
                    <Bookmark
                      size={16}
                      className="text-indigo-500 shrink-0"
                    />
                    <h3 className="font-semibold text-sm text-slate-800">
                      {resource.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="md:col-span-4 text-sm text-slate-500 line-clamp-2">
                  {resource.description || "No description available"}
                </p>

                {/* Tags */}
                <div className="md:col-span-2 flex flex-wrap gap-1.5">
                  {resource.tags.length > 0 ? (
                    resource.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400">No tags</span>
                  )}
                </div>

                {/* Category */}
                <div className="md:col-span-2">
                  <span className="inline-block text-xs font-medium bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full">
                    {resource.category}
                  </span>
                </div>

                {/* Actions */}
                <div className="md:col-span-1 flex items-center justify-between md:justify-center">
                  <span className="text-xs text-slate-400 md:hidden">
                    Favourite
                  </span>

                  <div className="flex items-center gap-3">
                    <Heart
                      size={18}
                      className="text-rose-500 fill-rose-500"
                    />
                    <MoreHorizontal
                      size={19}
                      className="text-slate-400 cursor-pointer hover:text-slate-700 transition"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Favourites;
