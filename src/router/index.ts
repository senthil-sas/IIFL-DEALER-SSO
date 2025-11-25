import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import store from "../store/index.ts";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "Login",
    component: () => import("../views/login/index.vue"),
  },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

router.beforeEach(async (_to: any, _from: any, next:any) => {
  let dealerClientCode = localStorage.getItem("dealerClientCode") && localStorage.getItem("dealerClientCode") != "undefined" && localStorage.getItem("dealerClientCode") != "null" ? localStorage.getItem("dealerClientCode") : null;
  dealerClientCode ? store.commit("auth/setClientCode", dealerClientCode) : "";
  next();
});