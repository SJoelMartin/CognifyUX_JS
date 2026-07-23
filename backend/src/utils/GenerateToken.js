import crypto from "crypto";

const generateTrackingToken = () =>
{
    return (
        "cux_" +
        crypto.randomBytes(8).toString("hex")
    );
};

export default generateTrackingToken;