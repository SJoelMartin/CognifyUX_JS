import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
{
    websiteId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Website",
        required:true
    },
    sessionId:{
        type:String,
        required:true
    },
    eventType:{
        type:String,
        required:true
    },
    page:{
        type:String
    },
    metadata:{
        type:Object
    },
    timestamp:{
        type:Date,
        default:Date.now
    }
});

export default mongoose.model(
    "Event",
    eventSchema
);