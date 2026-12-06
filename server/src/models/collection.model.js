import mongoose, {Schema} from "mongoose";
const collectionSchema=new Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true,
        trim:true
    },
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    resources:[
        {
          
        type: mongoose.Schema.Types.ObjectId,
        ref: "Resource"  
        }
    ],
    visibility:{
    type: String,
    enum: ["public", "private"],
    default: "private" 
    }
},{
    timestamps:true
})

export const Collection= mongoose.model('Collection',collectionSchema)