import crypto from "crypto";

export const getSessionId = ()=>{

    let sessionId =
    sessionStorage.getItem(
        "cux_session"
    );

    if(sessionId)
        return sessionId;

    sessionId = crypto.randomUUID();
    sessionStorage.setItem( "cux_session", sessionId);
    return sessionId;
}