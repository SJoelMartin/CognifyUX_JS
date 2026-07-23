import mongoose from "mongoose";

const refreshTokenSchema =
    new mongoose.Schema({
        companyId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Company"
        },
        token:{
            type:String,
            required:true
        }
    },
    {
        timestamps:true
    }
);

export default mongoose.model(
    "RefreshToken",
    refreshTokenSchema
);