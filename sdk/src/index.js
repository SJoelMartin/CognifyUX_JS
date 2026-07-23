import { trackPageView , trackClicks , trackScroll , trackExit } from "./tracker.js";

window.CognifyUX = {
    init(config){
        window.CUX_TOKEN =
        config.token;
        console.log(
            "CognifyUX Started"
        );
        trackPageView();
        trackClicks();
        trackScroll();
        trackExit();
    }
}