
import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import {
  Heart,
  Pencil,
  Trash2,
  ExternalLink,
  ArrowLeft,
  FileText,
  CalendarDays,
} from "lucide-react";
import toast from "react-hot-toast";

interface Resource {
  _id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  type: string;
  url: string;
  favourite: boolean;
  createdAt: string;
  updatedAt: string;
}

function ResourceDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [readresource, setreadResource] = useState<Resource | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getresourcedetail = async () => {
      try {
        const resourcedetail = await api.get(`/api/resources/${id}`);
        setreadResource(resourcedetail.data.resource);
      } catch (error) {
        toast.error("Unable to load resource details");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getresourcedetail();
  }, [id]);

  const handledelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/api/resources/${id}`);
      toast.success("Resource deleted successfully");
      navigate("/resources");
    } catch (error) {
      toast.error("Failed to delete resource");
      console.log(error);
    }
  };

  const handleFavourite = async () => {
    try {
      await api.patch(`/api/resources/${id}/favourite`);

      toast.success(
        readresource?.favourite
          ? "Removed from favourites"
          : "Added to favourites"
      );

      setreadResource((prev) =>
        prev ? { ...prev, favourite: !prev.favourite } : prev
      );
    } catch (error) {
      toast.error("Unable to update favourite");
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/80 p-6">
        <div className="max-w-6xl mx-auto bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-sm text-slate-500">Loading resource details...</p>
        </div>
      </div>
    );
  }

  if (!readresource) {
    return (
      <div className="min-h-screen bg-slate-50/80 p-6">
        <div className="max-w-6xl mx-auto bg-white border border-slate-200 rounded-xl p-10 text-center">
          <h2 className="text-lg font-semibold text-slate-800">
            Resource not found
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            This resource may have been deleted or is unavailable.
          </p>
          <button
            onClick={() => navigate("/resources")}
            className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition cursor-pointer"
          >
            Back to Resources
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/80 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">

        {/* Back Navigation */}
        <Link
          to="/resources"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition mb-5"
        >
          <ArrowLeft size={17} />
          Back to Resources
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Main Resource Content */}
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">

            {/* Resource Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-indigo-600 mb-3">
                  <FileText size={19} />
                  <span className="text-sm font-semibold">
                    Resource Details
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 break-words">
                  {readresource.title}
                </h1>

                <span className="inline-block bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full text-xs font-semibold mt-4">
                  {readresource.category}
                </span>
              </div>

              <button
                onClick={handleFavourite}
                title={
                  readresource.favourite
                    ? "Remove from favourites"
                    : "Add to favourites"
                }
                className={`p-2.5 rounded-xl border transition cursor-pointer shrink-0 ${
                  readresource.favourite
                    ? "bg-rose-50 border-rose-200 text-rose-500"
                    : "bg-white border-slate-200 text-slate-400 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200"
                }`}
              >
                <Heart
                  size={21}
                  className={readresource.favourite ? "fill-rose-500" : ""}
                />
              </button>
            </div>

            <div className="border-t border-slate-100 my-7" />

            {/* Tags */}
            <div className="mb-7">
              <h3 className="text-sm font-semibold text-slate-700 mb-3">
                Tags
              </h3>

              <div className="flex flex-wrap gap-2">
                {readresource.tags?.length > 0 ? (
                  readresource.tags.map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">No tags added</p>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="mb-7">
              <h3 className="text-sm font-semibold text-slate-700 mb-3">
                Description
              </h3>

              <p className="text-sm text-slate-600 leading-7 whitespace-pre-wrap">
                {readresource.description || "No description available."}
              </p>
            </div>

            {/* Resource URL */}
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">
                Resource URL
              </h3>

              <a
                href={readresource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 hover:underline break-all"
              >
                {readresource.url}
                <ExternalLink size={15} className="shrink-0" />
              </a>
            </div>

            {/* Dates */}
            <div className="border-t border-slate-100 mt-7 pt-5 flex flex-wrap gap-5">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CalendarDays size={15} />
                Created:{" "}
                {new Date(readresource.createdAt).toLocaleDateString()}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CalendarDays size={15} />
                Updated:{" "}
                {new Date(readresource.updatedAt).toLocaleDateString()}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-5">

            {/* Favourite Status */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-rose-50 text-rose-500 rounded-xl">
                  <Heart
                    size={20}
                    className={readresource.favourite ? "fill-rose-500" : ""}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 text-sm">
                    {readresource.favourite
                      ? "In your favourites"
                      : "Add to favourites"}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {readresource.favourite
                      ? "Saved for quick access"
                      : "Save this resource for later"}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
              <h3 className="font-bold text-slate-800 mb-4">
                Resource Actions
              </h3>

              <div className="space-y-3">

                <button
                  onClick={() => navigate(`/resources/${id}/edit`)}
                  className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer"
                >
                  <Pencil size={16} />
                  Edit Resource
                </button>

                <button
                  onClick={handledelete}
                  className="w-full flex items-center justify-center gap-2 border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 px-4 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer"
                >
                  <Trash2 size={16} />
                  Delete Resource
                </button>

                <button
                  onClick={() => window.open(readresource.url, "_blank", "noopener,noreferrer")}
                  className="w-full flex items-center justify-center gap-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer"
                >
                  <ExternalLink size={16} />
                  Open Resource
                </button>

              </div>
            </div>

            {/* Resource Information */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
              <h3 className="font-bold text-slate-800 mb-4">
                Resource Information
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Type</span>
                  <span className="font-medium text-slate-700 capitalize">
                    {readresource.type}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Category</span>
                  <span className="font-medium text-slate-700">
                    {readresource.category}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Tags</span>
                  <span className="font-medium text-slate-700">
                    {readresource.tags?.length || 0}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ResourceDetails;
