import { createApp, defineAsyncComponent } from "vue";

import "./style.css";
import "./tailwind/tailwind.css";

import router from "./router";
import store from "./store";
import App from "./App.vue";
import VOtpInput from "vue3-otp-input";
import VueTippy from "vue-tippy";
import "tippy.js/dist/tippy.css";

import { vNumberOnly } from "./directives/keyRestrict"
import { vAlphaNumberOnly } from "./directives/alphaNumeric";
import { vAlphaNumberWithSpaceOnly } from "./directives/alphaNumericWithSpace";
import RestrictAfterDot from "./directives/restrictAfterDot";
import digitLimit from "./directives/digitLimit";
import decimalLimit from './directives/decimalLimit'
import { getDeviceId } from "./composables/commonFunctions";
const app = createApp(App).use(store).use(router);

const icons = defineAsyncComponent(() => import("./components/icons.vue"));

const createAcc = defineAsyncComponent(
  () => import("./views/login/createAcc.vue")
);

const avatar = defineAsyncComponent(() => import("./components/avatar.vue"));

const errorMsg = defineAsyncComponent(
  () => import("./views/login/errorMsg.vue")
);

const circleLoader = defineAsyncComponent(() => import("./components/circleLoader.vue"))


app.component("icons", icons);
app.component("avatar", avatar);
app.component("createAcc", createAcc);
app.component("v-otp-input", VOtpInput);
// Use the components
app.component("errorMsg", errorMsg);
app.component("circleLoader", circleLoader)

app.use(VueTippy, { defaultProps: { placement: "top", arrow: true } });
app.directive('number-only', vNumberOnly)
app.directive('alphaNumeric-only', vAlphaNumberOnly)
app.directive("restrict-after-dot", RestrictAfterDot);
app.directive('alphaNumericWithSpace-only', vAlphaNumberWithSpaceOnly)
app.directive("digit-limit", digitLimit)
app.directive('decimal-limit', decimalLimit)
getDeviceId()
app.mount("#app");
