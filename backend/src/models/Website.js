import mongoose from "mongoose";
import Company from "./Company.js";

const websiteSchema = new mongoose.Schema(
{
    companyId:
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true
    },

    domain:
    {
        type: String,
        required: true
    },

    token:
    {
        type: String,
        required: true,
        unique: true
    }
},
{
    timestamps: true
}
);

export default mongoose.model("Website", websiteSchema);