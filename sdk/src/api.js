export const API_URL = "http://localhost:5000/api/events";

export const sendBatch = async(payload)=>{
    try{
        await fetch(
            API_URL,
            {
                method:"POST",
                headers:{
                    "Content-Type":
                    "application/json"
                },
                body:JSON.stringify(
                    payload
                )
            }
        );
    }
    catch(err){
        console.error(err);
    }
}