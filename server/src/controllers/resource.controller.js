import { asyncHandler } from "../utils/asyncHandler.js";
import mongoose from "mongoose";
import { Resource } from "../models/resource.model.js";
import { uploadResourceToCloudinary } from "../utils/cloudinary.js";
const createResource=asyncHandler(async (req, res) => {
const {
        title,
        description,
        category,
        tags,
        type,
        url
    } = req.body;
    if(!title?.trim() ||
    !description?.trim() ||
    !category?.trim() ||
    !type?.trim()){
    return res.status(400).json({ message: "All fields are required" });
}
    const file = req.file; //for adding pdf
    if(type==="pdf" && !file){
        return res.status(400).json({message:"Pdf is required"})
    }
    let resourceUrl = url;
    if(type==="pdf"){
        const uploadResult = await uploadResourceToCloudinary(file.path);

    resourceUrl = uploadResult.secure_url;
    }

const parsedTags = tags ? JSON.parse(tags) : [];
const resource=await Resource.create({
    title,
    description,
    category,
    tags:parsedTags,
    type,
    url:resourceUrl,
    owner:req.user._id
    });
    if(!resource) {
        return res.status(500).json({ message: "Resource creation failed" });
    }
    return res.status(201).json({
        message: "Resource created successfully",
        resource
    })
});

const getAllResources=asyncHandler(async (req, res) => {
    const {page=1,limit=10,sort}=req.query;
    const skip=(Number(page)-1)*Number(limit);
    let sortOption = { createdAt: -1 };
    if (sort) {
    sortOption = sort;
}
    const resources=await Resource.find({
        owner:req.user._id

    }).populate("owner", "fullName email")
    .sort(sortOption)
    .skip(skip)
    .limit(Number(limit));
    if(resources.length===0) {
        return res.status(404).json({
             message: "No resources found" 
            });
    }
    return res.status(200).json({
        message: "Resources fetched successfully",
        resources
    })
})
const getResourceById=asyncHandler(async (req, res) => {
    const {id}=req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
        message: "Invalid resource ID"
    });
}
    const resource=await Resource.findById(id)
    if(!resource) {
        return res.status(404).json({
             message: "Resource not found" 
            });
    }
    if(resource.owner.toString()!==req.user._id.toString()){
        return res.status(403).json({
            message: "You are not authorized to access this resource"
        });
    }
    return res.status(200).json({
        message: "Resource fetched successfully",
        resource
    });
})
const updateResource=asyncHandler(async (req, res) => {
const {id}=req.params;
if(!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
        message: "Invalid resource ID"
    });
}
const resource=await Resource.findById(id)
if(!resource) {
    return res.status(404).json({
        message: "Resource not found"
    });
}
if(resource.owner.toString()!==req.user._id.toString()){
    return res.status(403).json({
        message: "You are not authorized to update this resource"
    });
}
const {title, description, category, tags, type, url}=req.body;
const updateResource=await Resource.findByIdAndUpdate(
    id,
    {
        title,
         description,
          category,
           tags, 
           type,
            url
    },{
        new:true,
        runValidators:true
    }
)
if(!updateResource) {
    return res.status(500).json({
        message: "Resource update failed"
    });
}
return res.status(200).json({
    message: "Resource updated successfully",
    resource:updateResource
});
})
const deleteResource=asyncHandler(async (req, res) => {
const {id}=req.params;
if(!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
        message: "Invalid resource ID"
    });
}
  const resource=await Resource.findById(id);
  if(!resource) {
    return res.status(404).json({
        message: "Resource not found"
    });
  }
  if(resource.owner.toString()!==req.user._id.toString()){
    return res.status(403).json({
        message: "You are not authorized to update this resource"
    });
}
  await Resource.findByIdAndDelete(id);
return res.status(200).json({
    message: "Resource deleted successfully",
    resource
   })
})
// Search Resources
const searchResources=asyncHandler(async (req, res) => {
const {query}=req.query;
if(!query){
    return res.status(400).json({
        message: "Search Query  is required"
    })
}
const resources=await Resource.find({
    owner:req.user._id,
    $or:[
        {
  title:{
        $regex:query,
        $options:"i" //Note: MongoDB ignores uppercase/lowercase.
    }
},
   {
       description:{
           $regex:query,
           $options:"i"
       }
   },
   {
       category:{
           $regex:query,
           $options:"i"
       }
   },
   {
       tags:{
           $regex:query,
           $options:"i"
       }
   }
    ]
  
})
return res.status(200).json({
    message: "Resources fetched successfully",
    resources
})

})

const filterResources=asyncHandler(async (req, res) => {
const {category,type,visibility}=req.query;
const filter={
    owner:req.user._id

}
if(category){
    filter.category=category
}
if(type){
    filter.type=type
}
if(visibility){
    filter.visibility=visibility
}
const resources = await Resource.find(filter)
    .populate("owner", "fullName email");

return res.status(200).json({
    message:"Resources filtered successfully",
    resources
})
})
const favouriteResource=asyncHandler(async (req, res) => {
const {id}=req.params;
if(!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
        message: "Invalid resource ID"
    });
}
const resource=await Resource.findById(id);
if(!resource) {
    return res.status(404).json({
        message: "Resource not found"
    });
}
 if(resource.owner.toString()!==req.user._id.toString()){
    return res.status(403).json({
        message: "You are not authorized to access this resource"
    });
}
resource.favourite=!resource.favourite;
await resource.save();
return res.status(200).json({
      message: "Favourite status updated successfully",
    resource
})



})
const getAllfavouriteResource=asyncHandler(async (req, res) => {
const resources=await Resource.find({
    owner:req.user._id,
    favourite:true
}).populate("owner", "fullName email");
if (resources.length === 0) {
    return res.status(200).json({
        message: "No favourite resources found",
        resources: []
    });
}
return res.status(200).json({
    message: "Favourite resources fetched successfully",
    resources
})

})
export {createResource,
    getAllResources,
    getResourceById,
    updateResource,
    deleteResource,
    searchResources,
    filterResources,
    favouriteResource,
    getAllfavouriteResource
}