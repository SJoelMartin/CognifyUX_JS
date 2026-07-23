import { api } from "./api.js";

export const createWebsite = async(domain, token) => {
    const res = await api.post( "/websites/create",
        { domain },
        {
            headers:
            {
                Authorization:
                `Bearer ${token}`
            }
        }
    );
    return res;
};

export const getWebsites = async(token) => {
    const res = await api.get(
        "/websites/show",
        {
            headers:
            {
                Authorization:
                `Bearer ${token}`
            }
        }
    );
    return res;
};
