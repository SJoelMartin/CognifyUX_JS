import { sendBatch } from "./api.js";

let buffer = [];

export const addEvent = ( event ) => {
    buffer.push(event);
    if(buffer.length >= 20){
        flush();
    }
}

export const flush = async() => {
    if(buffer.length===0)
        return;
    const events = [...buffer];
    buffer=[];
    await sendBatch({
        token:
        window.CUX_TOKEN,
        events
    });
}

setInterval(
    flush,
    10000
);