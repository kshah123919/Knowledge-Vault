
import api from "../services/api";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FilePenLine, Save, ArrowLeft } from "lucide-react";

function EditResource() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, settitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [tags, setTags] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    const getresourcedetail = async () => {
      try {
        const resourcedetail = await api.get(`/api/resources/${id}`);
        const resource = resourcedetail.data.resource;

        settitle(resource.title);
        setDescription(resource.description);
        setCategory(resource.category);
        setType(resource.type);
        setTags(resource.tags.join(", "));
        setUrl(resource.url);
      } catch (error) {
        toast.error("Unable to load resource details");
        console.log(error);
      }
    };

    getresourcedetail();
  }, [id]);

  const handleUpdate = async () => {
    try {
      await api.patch(`/api/resources/${id}`, {
        title: title,
        description: description,
        category: category,
        type: type,
        tags: tags.split(",").map((tag) => tag.trim()),
        url: url,
      });

      toast.success("Resource updated successfully");
      navigate("/resources");
    } catch (error) {
      toast.error("Error while editing resource");
      console.log(error);
    }
  };

  const inputStyle =
    "w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 bg-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelStyle = "block text-sm font-semibold text-slate-700 mb-2";

  return (
    <div className="min-h-screen bg-slate-50/80 p-4 sm:p-6">
      <div className="max-w-2xl mx-auto mt-4 sm:mt-8">

        {/* Back Button */}
        <button
          onClick={() => navigate("/resources")}
          className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition mb-5 cursor-pointer"
        >
          <ArrowLeft size={17} />
          Back to Resources
        </button>

        {/* Form Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                <FilePenLine size={22} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Edit Resource
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Update your saved learning resource details.
                </p>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="p-6 space-y-5">

            {/* Title */}
            <div>
              <label className={labelStyle}>Title</label>
              <input
                value={title}
                placeholder="Enter resource title"
                className={inputStyle}
                onChange={(e) => settitle(e.target.value)}
              />
            </div>

            {/* Category */}
            <div>
              <label className={labelStyle}>Category</label>
              <select
                className={inputStyle}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select Category</option>
                <option value="DSA">DSA</option>
                <option value="Web Development">Web Development</option>
                <option value="Programming">Programming</option>
                <option value="Database">Database</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Tags */}
            <div>
              <label className={labelStyle}>Tags</label>
              <input
                className={inputStyle}
                value={tags}
                placeholder="Java, React, DSA (comma separated)"
                onChange={(e) => setTags(e.target.value)}
              />
              <p className="text-xs text-slate-400 mt-1.5">
                Separate multiple tags using commas.
              </p>
            </div>

            {/* Description */}
            <div>
              <label className={labelStyle}>Description</label>
              <textarea
                value={description}
                rows={4}
                placeholder="Write a short description..."
                className={`${inputStyle} resize-y`}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* URL */}
            <div>
              <label className={labelStyle}>Resource URL</label>
              <input
                type="url"
                value={url}
                placeholder="https://example.com"
                className={inputStyle}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>

            {/* Type */}
            <div>
              <label className={labelStyle}>Resource Type</label>
              <select
                className={inputStyle}
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="pdf">PDF</option>
                <option value="video">Video</option>
                <option value="link">Link</option>
                <option value="note">Note</option>
              </select>
            </div>

          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
            <button
              onClick={() => navigate("/resources")}
              className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-600 text-sm font-semibold hover:bg-white transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              onClick={handleUpdate}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow-sm cursor-pointer"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EditResource;

