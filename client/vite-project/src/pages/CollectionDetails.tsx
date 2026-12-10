
import { useState, useEffect } from "react";
import { FileText, Folder, Search, X, ArrowLeft, Plus } from "lucide-react";
import api from "../services/api";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

interface Resource {
  _id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
}

interface Collections {
  _id: string;
  title: string;
  description: string;
  resources: Resource[];
  visibility: "public" | "private";
}

function CollectionDetails() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [collection, setCollection] = useState<Collections | null>(null);
  const [resources, setresources] = useState<Resource[]>([]);
  const [selectedResources, setSelectedResources] = useState<string[]>([]);
  const [showResources, setShowResources] = useState(false);

  const { id } = useParams();

  // Get collection
  useEffect(() => {
    const getAllCollection = async () => {
      try {
        const collectionretrieve = await api.get(`/api/v1/collections/${id}`);
        console.log(collectionretrieve.data);
        setCollection(collectionretrieve.data.collection);
      } catch (error) {
        console.log(error);
      }
    };

    getAllCollection();
  }, [id]);

  // Get all resources
  useEffect(() => {
    const getAllResources = async () => {
      try {
        const getAllresource = await api.get(`/api/resources`);
        console.log(getAllresource.data);
        setresources(getAllresource.data.resources);
      } catch (error) {
        console.log(error);
      }
    };

    getAllResources();
  }, []);

  // Select / unselect resource
  const handleselect = (resourceId: string, checked: boolean) => {
    if (checked === true) {
      setSelectedResources((prev) => [...prev, resourceId]);
    } else {
      setSelectedResources((prev) =>
        prev.filter((id) => id !== resourceId)
      );
    }
  };

  // Add selected resources
  const handleresources = async () => {
    try {
      for (const resourceId of selectedResources) {
        const addresource = await api.post(
          `/api/v1/collections/${id}/resources/${resourceId}`
        );

        setCollection(addresource.data.collection);
      }

      await Swal.fire({
        title: "Success!",
        text: `${selectedResources.length} resources added successfully`,
        icon: "success",
        confirmButtonText: "OK",
      });

      setSelectedResources([]);
      setShowResources(false);
      setSearch("");
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Error!",
        text: "Error while adding resources",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handledelete = async () => {
    const result = await Swal.fire({
      title: "Delete collection?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      await api.delete(`/api/v1/collections/${id}`);
      toast.success("Collection Deleted Successfully");
      navigate("/collections");
    } catch (error) {
      console.log(error);
      toast.error("Error while deleting collection");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/80 p-6">

      {/* Back Navigation */}
      <Link
        to="/collections"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 mb-5 transition-colors"
      >
        <ArrowLeft size={18} />
        Back to Collections
      </Link>

      <h2 className="font-bold text-2xl text-slate-800">
        Collection Details
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        View and manage the resources in your collection.
      </p>

      {/* Collection Card */}
      <div className="max-w-2xl mt-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

        {/* Header */}
        <div className="flex items-center justify-between gap-3">

          <div className="flex items-center gap-3 min-w-0">
            <div className="p-3 bg-amber-50 rounded-xl">
              <Folder size={25} className="text-amber-500" />
            </div>

            <p className="text-xl font-bold text-slate-800 break-words">
              {collection?.title}
            </p>
          </div>

          <div className="flex gap-2 shrink-0">

            <button
              onClick={() => navigate(`/collections/${id}/edit`)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Edit
            </button>

            <button
              onClick={handledelete}
              className="px-3 py-2 rounded-lg text-sm font-medium bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
            >
              Delete
            </button>

          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-500 mt-4 leading-relaxed">
          {collection?.description}
        </p>

        {/* Resources Count + Visibility */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">

          <div>
            <p className="text-2xl font-bold text-slate-800">
              {collection?.resources.length || 0}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Resources in this collection
            </p>
          </div>

          <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
              collection?.visibility === "public"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {collection?.visibility}
          </span>

        </div>

        {/* Resources Heading + Add Button */}
        <div className="flex items-center justify-between mt-7 mb-3">

          <h3 className="font-bold text-slate-800">
            Resources
          </h3>

          <button
            onClick={() => setShowResources(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
          >
            <Plus size={17} />
            Add Resources
          </button>

        </div>

        {/* Empty State OR Resources */}
        {collection?.resources.length === 0 ? (

          <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-10 mt-3">

            <div className="flex flex-col items-center justify-center text-center">

              <FileText size={35} className="text-slate-300 mb-3" />

              <p className="font-semibold text-slate-700">
                No resources in this collection yet.
              </p>

              <p className="text-sm text-slate-400 mt-1">
                Add resources to get started.
              </p>

            </div>

          </div>

        ) : (

          <div className="mt-3 space-y-2">

            {collection?.resources.map((resource) => (

              <div
                key={resource._id}
                className="flex items-center justify-between border border-slate-100 rounded-xl p-4 hover:bg-slate-50 transition-colors"
              >

                <div className="flex items-center gap-3 min-w-0">

                  <div className="p-2 bg-indigo-50 rounded-lg shrink-0">
                    <FileText size={19} className="text-indigo-600" />
                  </div>

                  <div className="min-w-0">
                    <Link
                    to={`/resources/${resource._id}`}
                    className="font-semibold text-sm text-slate-800 hover:text-indigo-600 hover:underline"
                >
                    {resource.title}
                </Link>

                    <p className="text-xs text-slate-500 mt-1">
                      {resource.category}
                    </p>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      {/* Add Resources Modal */}
      {showResources && (

        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[80vh] overflow-y-auto shadow-xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between">

              <div>
                <h3 className="font-bold text-lg text-slate-800">
                  Add Resources
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Select resources for {collection?.title}
                </p>
              </div>

              <button
                onClick={() => setShowResources(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
              >
                <X size={20} />
              </button>

            </div>

            {/* Search */}
            <div className="relative mt-5 mb-4">

              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search resources..."
                className="border border-slate-200 rounded-xl w-full px-3 py-2.5 pl-10 text-sm outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            {/* Resource Selection */}
            <div className="space-y-2">

              {resources
                .filter((resource) =>
                  resource.title.toLowerCase().includes(search.toLowerCase())
                )
                .map((resource) => (

                  <label
                    key={resource._id}
                    className="flex items-start gap-3 border border-slate-100 rounded-xl p-3 cursor-pointer hover:bg-indigo-50/40 hover:border-indigo-100 transition-colors"
                  >

                    <input
                      type="checkbox"
                      checked={selectedResources.includes(resource._id)}
                      onChange={(e) =>
                        handleselect(resource._id, e.target.checked)
                      }
                      className="mt-1 accent-indigo-600"
                    />

                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm text-slate-800">
                        {resource.title}
                      </h3>

                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {resource.description}
                      </p>

                      <p className="text-xs text-indigo-600 font-medium mt-2">
                        {resource.category}
                      </p>
                    </div>

                  </label>

                ))}

            </div>

            {/* Add Selected */}
            <div className="flex justify-end mt-5 pt-4 border-t border-slate-100">

              <button
                onClick={handleresources}
                disabled={selectedResources.length === 0}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
              >
                Add Selected ({selectedResources.length})
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default CollectionDetails;
