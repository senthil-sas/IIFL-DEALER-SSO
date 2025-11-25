
import store from "../store/index.ts";
import { ref } from "vue";
import FingerprintJS from "@fingerprintjs/fingerprintjs";

const fpPromise = FingerprintJS.load();

const clearAction = ref();
function timer(remaining: number) {
  var time;
  var m: any = Math.floor(remaining / 60);
  var s: any = remaining % 60;
  s = s < 10 ? "0" + s : s;
  time = m + ":" + s;
  remaining -= 1;

  if (remaining >= 0) {
    clearAction.value = setTimeout(() => {
      timer(remaining);
      localStorage.setItem("pageTimer", remaining as any);
    }, 1000);
  } else {
    store.commit("auth/setResendCount", "reset");

    store.commit("setLoginStage", "forgotPassword");
  }
  store.commit("auth/setTimerValue", time);
  //timerVal.value = time;
}

const getDeviceId = async () => {
  await fpPromise
    .then((fp: { get: () => any }) => fp.get())
    .then((result: { visitorId: any }) => {
      (window as any).deviceId = result.visitorId;
      store.commit("auth/setDeviceId", (window as any).deviceId);
    });
};

export {
  timer,
  getDeviceId,
};
