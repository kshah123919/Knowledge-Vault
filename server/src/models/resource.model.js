import mongoose, {Schema} from "mongoose";

const resourceschema=new Schema({
    title:{
        type:String,
        required:true,
        trim: true,
    },
    description:{
        type:String,
        required:true,
        trim: true,
    },
    category:{
        type:String,
        required:true,
        trim: true,
    },
    tags: [{
        type: String
    }],
    type:{
        type:String,
        enum: ["pdf", "video", "link", "note"],
        required:true,
    },
    url:{
        type:String,
        trim: true,
    },
    owner:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
    },
    favourite:{
        type:Boolean,
        default:false
    },
    visibility:{
        type:String,
        enum:["public","private"],
        default:"public"
    },
    
},{
    timestamps:true
})

export const Resource = mongoose.model('Resource', resourceschema);