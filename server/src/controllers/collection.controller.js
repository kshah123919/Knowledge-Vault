import { Collection } from "../models/collection.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import mongoose from "mongoose";
import { Resource } from "../models/resource.model.js";
const createCollection=asyncHandler(async(req,res)=>{
const {title,description,visibility}=req.body;
if(!title  ){
return res.status(400).json({
     message: "Title is required"
     });
}
const collection=await Collection.create({
    title,
    description,
    visibility,
    owner:req.user._id
})
if(!collection){
    return res.status(500).json({
        message: "Failed to create collection"
    })
}
return res.status(201).json({
    message: "Collection created successfully",
    collection
})

});
const getAllCollections=asyncHandler(async(req,res)=>{
    const collections =await Collection.find({
        owner:req.user._id
    }).populate("owner", "fullName email");
    
    return res.status(200).json({
        message: "Collections retrieved successfully",
        collections
    })
})

const getCollectionById=asyncHandler(async(req,res)=>{
 const {id}=req.params;
     if (!mongoose.Types.ObjectId.isValid(id)) {
     return res.status(400).json({
         message: "Invalid collection ID"
     });
 }
 const collection =await Collection.findById(id).populate("resources")
 if(!collection){
    return res.status(404).json({
        message: "Collection not found"
    })
 }
  if(collection.owner.toString()!==req.user._id.toString()){
        return res.status(403).json({
            message: "You are not authorized to access this collection"
        });
    }

    return res.status(200).json({
        message: "Collection retrieved successfully",
        collection
    });
})
const updateCollection=asyncHandler(async(req,res)=>{
const {id}=req.params;
if(!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
        message: "Invalid collection ID"
    });
}
const collection=await Collection.findById(id)
if(!collection){
    return res.status(404).json({
        message: "Collection not found"
    })
}
if(collection.owner.toString()!==req.user._id.toString()){
    return res.status(403).json({
        message: "You are not authorized to update this collection"
    });
}
const {title,description,visibility}=req.body;
const updateCollection=await Collection.findByIdAndUpdate(
    id,{
        title,
        description,
        visibility
    },{
        returnDocument: "after", //it return doc after it has been updated
        runValidators:true
    }
)
if(!updateCollection){
    return res.status(500).json({
        message: "Failed to update collection"
    })
}
return res.status(200).json({
    message: "Collection updated successfully",
    collection: updateCollection
})

})
const deleteCollection=asyncHandler(async(req,res)=>{
    const {id}=req.params;
 if(!mongoose.Types.ObjectId.isValid(id)) {
     return res.status(400).json({
         message: "Invalid collection ID"
     });
 }
 const collection=await Collection.findById(id);
 if(!collection){
    return res.status(404).json({
        message: "Collection not found"
    })
 }
 if(collection.owner.toString()!==req.user._id.toString()){
    return res.status(403).json({
        message: "You are not authorized to delete this collection"
    });
 }
 await Collection.findByIdAndDelete(id);
 return res.status(200).json({
    message: "Collection deleted successfully",
    collection
 })

})
//addding resource to collection
const addResourceToCollection=asyncHandler(async(req,res)=>{
    const {collectionId,resourceId}=req.params;
    if(!mongoose.Types.ObjectId.isValid(collectionId)) {
     return res.status(400).json({
         message: "Invalid collection ID"
     });
 }
 if(!mongoose.Types.ObjectId.isValid(resourceId)) {
     return res.status(400).json({
         message: "Invalid resource ID"
     });
 }
const collection=await Collection.findById(collectionId);
if(!collection){
    return res.status(404).json({
        message: "Collection not found"
    })
}
if(collection.owner.toString()!==req.user._id.toString()){
    return res.status(403).json({
        message: "You are not authorized to add this resource to the collection"
    });
 }
const resource=await Resource.findById(resourceId);
if(!resource){
    return res.status(404).json({
        message: "Resource not found"
    })
}
if (collection.resources.includes(resourceId)) {
    return res.status(400).json({
        message: "Resource already exists in this collection"
    });
}
collection.resources.push(resourceId);
await collection.save();
return res.status(200).json({
    message: "Resource added to collection successfully",
    collection
})

})
const deleteResourceFromCollection=asyncHandler(async(req,res)=>{
const {collectionId,resourceId}=req.params;
 if(!mongoose.Types.ObjectId.isValid(collectionId)) {
     return res.status(400).json({
         message: "Invalid collection ID"
     });
 }
 if(!mongoose.Types.ObjectId.isValid(resourceId)) {
     return res.status(400).json({
         message: "Invalid resource ID"
     });
 }
 const collection=await Collection.findById(collectionId);
if(!collection){
    return res.status(404).json({
        message: "Collection not found"
    });
}
if(collection.owner.toString()!==req.user._id.toString()){
    return res.status(403).json({
        message: "You are not authorized to delete this resource from the collection"
    });
 }
const resource=await Resource.findById(resourceId);
if(!resource){
    return res.status(404).json({
        message: "Resource not found"
    });
}
await collection.resources.pull(resourceId);
await collection.save();
return res.status(200).json({
    message: "Resource deleted from collection successfully",
    collection
})


})
export {
   createCollection ,
   getAllCollections,
    getCollectionById,
   updateCollection,
   deleteCollection,
   addResourceToCollection,
   deleteResourceFromCollection
}