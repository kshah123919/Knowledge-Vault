
import api from "../../services/api";
import toast from "react-hot-toast";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FilePlus2, Upload, ArrowLeft, Save, FileText } from "lucide-react";

function AddResource() {
  const navigate = useNavigate();

  const [title, settitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [tags, setTags] = useState("");
  const [url, setUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !category || !type) {
      toast.error("Please fill in title, category and type");
      return;
    }

    if (type === "pdf" && !file) {
      toast.error("Please select a PDF file");
      return;
    }

    if (type !== "pdf" && !url.trim()) {
      toast.error("Please enter the resource URL");
      return;
    }

    try {
      setSubmitting(true);

      const formData = new FormData();

      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("category", category);
      formData.append("type", type);

      formData.append(
        "tags",
        JSON.stringify(
          tags.split(",").map((tag) => tag.trim()).filter(Boolean)
        )
      );

      if (type === "pdf" && file) {
        formData.append("file", file);
      } else {
        formData.append("url", url.trim());
      }

      const response = await api.post("/api/resources", formData);

      console.log(response.data);

      toast.success("Resource added successfully!");
      navigate("/resources");
    } catch (error) {
      console.log(error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Failed to add resource"
        );
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle =
    "w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 bg-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelStyle =
    "block text-sm font-semibold text-slate-700 mb-2";

  return (
    <div className="min-h-screen bg-slate-50/80 p-4 sm:p-6">
      <div className="max-w-3xl mx-auto mt-4 sm:mt-8">

        {/* Back Navigation */}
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
                <FilePlus2 size={22} />
              </div>

              <div>
                <h1 className="text-xl font-bold text-slate-800">
                  Add Resource
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Save your learning materials in one place.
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
                type="text"
                value={title}
                onChange={(e) => settitle(e.target.value)}
                className={inputStyle}
                placeholder="Enter resource title"
              />
            </div>

            {/* Description */}
            <div>
              <label className={labelStyle}>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`${inputStyle} h-32 resize-y`}
                placeholder="Add a short description about this resource..."
              />
            </div>

            {/* Category and Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className={labelStyle}>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputStyle}
                >
                  <option value="">Select Category</option>
                  <option value="DSA">DSA</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Programming">Programming</option>
                  <option value="Database">Database</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className={labelStyle}>Resource Type</label>
                <select
                  value={type}
                  onChange={(e) => {
                    setType(e.target.value);
                    setFile(null);
                    setUrl("");
                  }}
                  className={inputStyle}
                >
                  <option value="">Select Type</option>
                  <option value="pdf">PDF</option>
                  <option value="video">Video</option>
                  <option value="link">Link</option>
                  <option value="note">Note</option>
                </select>
              </div>

            </div>

            {/* Tags */}
            <div>
              <label className={labelStyle}>Tags</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className={inputStyle}
                placeholder="e.g. React, JavaScript, DSA"
              />
              <p className="text-xs text-slate-400 mt-1.5">
                Separate multiple tags using commas.
              </p>
            </div>

            {/* PDF Upload */}
            {type === "pdf" ? (
              <div>
                <label className={labelStyle}>Upload PDF</label>

                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-indigo-300 transition bg-slate-50/50">

                  <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                    <Upload size={22} />
                  </div>

                  <p className="text-sm font-semibold text-slate-700">
                    Choose a PDF file
                  </p>

                  <p className="text-xs text-slate-400 mt-1">
                    Maximum file size: 10 MB
                  </p>

                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    className="mt-4 block w-full text-sm text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-600 hover:file:bg-indigo-100 cursor-pointer"
                    onChange={(e) => {
                      const selectedFile = e.target.files?.[0];

                      if (!selectedFile) return;

                      const maxSize = 10 * 1024 * 1024;

                      if (selectedFile.size > maxSize) {
                        toast.error("PDF size must be less than 10 MB");
                        e.target.value = "";
                        setFile(null);
                        return;
                      }

                      if (
                        selectedFile.type !== "application/pdf" &&
                        !selectedFile.name.toLowerCase().endsWith(".pdf")
                      ) {
                        toast.error("Please select a valid PDF file");
                        e.target.value = "";
                        setFile(null);
                        return;
                      }

                      setFile(selectedFile);
                    }}
                  />

                  {file && (
                    <div className="flex items-center justify-center gap-2 mt-4 text-sm text-indigo-600">
                      <FileText size={17} />
                      <span className="font-medium break-all">
                        {file.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ) : type !== "" ? (
              <div>
                <label className={labelStyle}>Resource URL</label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className={inputStyle}
                  placeholder="https://example.com"
                />
              </div>
            ) : null}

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
              type="button"
              disabled={submitting}
              onClick={handleSubmit}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow-sm cursor-pointer"
            >
              <Save size={17} />
              {submitting ? "Adding Resource..." : "Add Resource"}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AddResource;
