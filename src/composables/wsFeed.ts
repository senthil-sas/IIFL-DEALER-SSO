import { reactive } from "vue";
import { setPrice ,getChg, getPerChg} from "./commonFunctions";

class wsFeed {
    private static instance: wsFeed;
    // private feedData = shallowReactive(new Map<string, ReturnType<typeof ref>>());
    private feedObj: any = reactive({});
    constructor() {
      if (!wsFeed.instance) {
        wsFeed.instance = this;
      }
      return wsFeed.instance;
    }

    setFeed(topic:any,decodedData:any) {
        this.feedObj[topic] = decodedData;
    }
    getFeed(data: any) {
        if (this.feedObj && this.feedObj[data.topic]) {
          let feed: any = this.feedObj[data.topic];
    
          if (feed.LastRate) {
            feed.LastRate = setPrice(feed.LastRate, data.exchange)
            feed.PClose = setPrice(feed.PClose ? feed.PClose : data.pdc ? data.pdc : '0.00', data.exchange);
            feed.chg = getChg(feed.LastRate, feed.PClose, data.exchange);
            feed.pchg = getPerChg(feed.chg,feed.PClose,data.exchange)
          }
    
          return feed;
        }
      }
}
export const wsFeedInstance = new wsFeed();