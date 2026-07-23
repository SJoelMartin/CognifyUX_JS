import { getSessionId } from "./session.js";
import { addEvent } from "./batcher.js";
import { API_URL } from "./api.js";

let previousPath = location.pathname;

setInterval(()=>{
    if( previousPath !== location.pathname ){
        addEvent(
            createEvent(
                "navigation",
                {
                    from:
                    previousPath,
                    to:
                    location.pathname
                }
            )
        );
        previousPath = location.pathname;
    }
},1000);

const pageStart = Date.now();

const createEvent = (type,metadata={})=>{
    return{
        sessionId:
        getSessionId(),
        eventType:type,
        page:
        location.pathname,
        metadata,
        timestamp:
        new Date()
    };
}

export const trackPageView = () => {
    addEvent(
        createEvent(
            "pageview"
        )
    );
}

export const trackClicks = () => {
    document.addEventListener(
        "click",
        (e)=>{
            const target =
            e.target;
            addEvent(
                createEvent(
                    "click",
                    {
                        tag:
                        target.tagName,
                        text:
                        target.innerText
                        ?.slice(0,50)
                    }
                )
            );
        }
    );
}

export const trackScroll = () => {
    let lastDepth = 0;
    window.addEventListener(
        "scroll",
        ()=>{
            const scrollTop =
            window.scrollY;
            const height =
            document.body.scrollHeight -
            window.innerHeight;
            const percent =
            Math.round(
                (scrollTop/height)*100
            );
            const depths =
            [25,50,75,100];
            depths.forEach(depth=>{
                if(
                    percent >= depth &&
                    depth > lastDepth
                ){
                    lastDepth =
                    depth;
                    addEvent(
                        createEvent(
                            "scroll",
                            {depth}
                        )
                    );
                }
            });
        }
    );
}

export const trackExit = () => {
    window.addEventListener(
        "beforeunload",
        ()=>{
            navigator.sendBeacon(
                API_URL,
                JSON.stringify({
                    token:
                    window.CUX_TOKEN,
                    events:[
                    createEvent(
                        "exit"
                    )
                    ]
                })
            );
        }
    );
    const duration = Date.now() - pageStart;
    createEvent(
        "exit",
        {
            duration
        }
    );
}