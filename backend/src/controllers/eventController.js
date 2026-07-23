import Event from "../models/Event.js";
import Website from "../models/Website.js";

export const ingestEvents = async(req,res) => {
    try{
        const {
            token,
            events
        } = req.body;
        const website =
        await Website.findOne({
            trackingToken:token
        });
        if(!website){
            return res.status(404).json({
                message:"Invalid Token"
            });
        }
        const docs =
        events.map(event=>({
            websiteId:website._id,
            sessionId:event.sessionId,
            eventType:event.eventType,
            page:event.page,
            metadata:event.metadata,
            timestamp:event.timestamp
        }));

        await Event.insertMany(docs);

        res.status(201).json({
            message:"Events Stored"
        });
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
}