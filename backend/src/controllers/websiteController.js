import Website from "../models/Website.js";
import generateTrackingToken from "../utils/GenerateToken.js";

export const registerWebsite = async (req, res) =>
{
    try
    {
        const { domain } = req.body;
        const token = generateTrackingToken();
        const website = await Website.create(
        {
            companyId: req.companyId,
            domain,
            token
        });

        res.status(201).json(website);
    }
    catch(error)
    {
        res.status(500).json(
        {
            message: error.message
        });
    }
};

export const getWebsites = async (req, res) =>
{
    try
    {
        const websites =
        await Website.find(
        {
            companyId: req.companyId
        });

        res.json(websites);
    }
    catch(error)
    {
        res.status(500).json(
        {
            message: error.message
        });
    }
};