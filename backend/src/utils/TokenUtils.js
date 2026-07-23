import jwt from "jsonwebtoken";

export const generateAccessToken = ( companyId ) => {
    return jwt.sign(
        {
            companyId
        },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn:"15m"
        }
    );
};

export const generateRefreshToken = ( companyId ) => {
    return jwt.sign(
    {
        companyId
    },
    process.env.JWT_REFRESH_SECRET,
    {
        expiresIn:"30d"
    }
    );
};