import api from '../../services/api';
import toast from 'react-hot-toast';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function AddResource() {
  const navigate=useNavigate()
    const[title,settitle]=useState("");
    const[description,setDescription]=useState("");
    const[category,setCategory]=useState("");
    const[type,setType]=useState("");
    const[tags,setTags]=useState("");
    const[url,setUrl]=useState("");
    const [file, setFile] = useState<File | null>(null);
    const handleSubmit=async()=>{
   
  //     try {
  //       const formData = new FormData();

  // formData.append("title", title);
  //     formData.append("description", description);
  //     formData.append("category", category);
  //     formData.append("type", type);

  //     formData.append(
  //       "tags",
  //       JSON.stringify(tags.split(",").map(tag => tag.trim()))
  //     );

  //     // Only add PDF when type is PDF
  //     if (type === "pdf" && file) {
  //       formData.append("file", file);
  //     }
  //      const response = await api.post("/api/resources", formData);

  //     console.log(response.data);

  //     toast.success("Resource added successfully!");

  //     navigate("/resources");
  //     } catch (error) {
  //       if (axios.isAxiosError(error)) {
  //   console.log(error.response?.data);

  //   toast.error(
  //     error.response?.data?.message || "Failed to add resource"
  //   );
  // } else {
  //   toast.error("Something went wrong");
  // }
  //     }

  console.log("1. HANDLE SUBMIT STARTED");

  try {
    const formData = new FormData();

    // your existing formData.append(...) code

    console.log("2. ABOUT TO SEND API");

    const response = await api.post("/api/resources", formData);

    console.log("3. API RESPONSE", response.data);

    toast.success("Resource added successfully!");
    navigate("/resources");

  } catch (error) {
    console.log("4. API ERROR", error);

    // your existing error handling
  }

      
    }
  return (

    <div className='p-6'>
      <h1 className='text-2xl font-bold'>Add Resource</h1>
<div className='max-w-3xl border bg-white rounded-xl p-6 mt-6'>
    <div>
        <label className='font-medium text-large'>Title</label>
    <input  className='w-full border rounded-lg px-3 py-2'type='text' value={title} onChange={(e) => settitle(e.target.value)}
  placeholder="Enter Resource Title"
/>
    </div>

<div>
<label className=' font-medium text-large'>Description</label>
<textarea className='border rounded-lg px-3 py-2 w-full h-32' id='description' name='Add Description ' value={description} 
onChange={(e)=>setDescription(e.target.value)}/>
</div>



 <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
  <div>
  <label className='font-semibold'>Category</label>
<select  value={category} onChange={(e)=>setCategory(e.target.value)} className='border rounded-lg px-3 py-2 w-full'>
 <option value="">Select Category</option>
<option value="DSA">DSA</option>
<option value="Web Development">Web Development</option>
<option value="Programming">Programming</option>
<option value="Database">Database</option>
<option value="Other">Other</option>
</select>
</div>


    <div>
      <label className='font-semibold'>Type</label>

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border rounded-lg px-3 py-2 w-full"
      >
        <option value="">Select Type</option>
        <option value="pdf">PDF</option>
        <option value="video">Video</option>
        <option value="link">Link</option>
        <option value="note">Note</option>
      </select>
    </div>

  


</div>
<label className='font-medium text-lg'>Tags</label>
<input className='w-full border rounded-lg px-3 py-2'
  type="text"
  value={tags}
  onChange={(e) => setTags(e.target.value)}
  placeholder="e.g. react, javascript"
/>

{type === "pdf" ? (
  <div>
    <label className="font-medium text-lg block mb-2">
    PDF File
  </label>
  <p className="text-sm text-gray-500 mt-1">
  Maximum file size: 10 MB
</p>
    

  <input
    type="file"
    accept=".pdf,application/pdf"
    className="w-full max-w-md border-2 border-gray-300 rounded-lg px-3 py-1.5 text-sm text-gray-500 cursor-pointer file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-gray-800"
    onChange={(e) => {
  const selectedFile = e.target.files?.[0];

  if (!selectedFile) return;

  const maxSize = 10 * 1024 * 1024;

  if (selectedFile.size > maxSize) {
    toast.error("PDF size must be less than 10 MB");
    return;
  }

  setFile(selectedFile);
}}
  />

    {file && (
  <p className="mt-2 text-sm text-gray-600">
    Selected: {file.name}
  </p>
)}
  </div>
) :(<div>
<label className='font-medium text-lg'>Url</label>
<input className='w-full border rounded-lg px-3 py-2'
type='text'
value={url}
onChange={(e)=>setUrl(e.target.value)}
 placeholder="Enter resource URL"
/>
</div>
)}

</div>
      <button type='button' className='bg-blue-600 text-white px-4 py-2 rounded-lg mt-4 cursor-pointer'
      onClick={handleSubmit}> Add Resource</button>
    </div>
  )
}

export default AddResource
