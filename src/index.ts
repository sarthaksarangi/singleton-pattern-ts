import { PubSubManager } from "./PubSubManager";

setInterval(() => {
  PubSubManager.getInstance().userSubscribe(
    (Math.random() * 1000).toString(),
    "APPL"
  );
}, 5000);
