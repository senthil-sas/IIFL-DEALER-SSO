<template>
  <fullPageLoader v-if="getFullpageLoader"/>
    <div class="h-full w-full flex flex-col justify-between" v-if="!store.state.auth.authCode && !getFullpageLoader">
    <div>
      <img :src="headerImg" alt="headerImg" class="w-full" />
    </div>
    <div class="flex items-end justify-center w-full px-5">
      <div class="lg:grid xl:grid-cols-12 flex flex-col-reverse gap-16 lg:gap-0 lg:grid-cols-10 w-full max-w-[1400px]">
        <div class="flex items-center justify-center lg:justify-start xl:col-span-7 lg:col-span-4 relative">
            <img loading="eager" :src="preLoginImg" alt="clientLogo" class="lg:flex hidden max-w-full h-auto pl-10" />
        </div>
        <div class="flex items-center justify-center lg:justify-end w-full xl:col-span-5 lg:col-span-6 py-4">
          <login v-if="stage == 'mobile'" class="loginCard" />
          <totp v-if="stage == 'totp'" class="loginCard" />
          <forgot_password v-if="stage == 'forgotPassword'" class="loginCard" />
          <unblock_account v-if="stage == 'ublockAccount'" class="loginCard" />
          <forgot_passoword_verify v-if="stage == 'forgotPasswordVerify'" class="loginCard" />
          <unblock_account_verify v-if="stage == 'unblockAccountVerify'" class="loginCard" />
          <registerTotp v-if="stage == 'registerTotp'" class="loginCard" />
          <otp v-if="stage == 'otp'" class="loginCard" />
          <createNewPassword v-if="stage == 'setNewPassword'" class="loginCard" />
          <verifyOtp v-if="stage == 'verifyOtp'" class="loginCard" />
          <acc_block v-if="stage == 'accBlock'" class="loginCard" />
          <success_msg v-if="stage == 'success_msg' || stage == 'sso_auth_msg'" class="loginCard min-w-[380px]" />
          <totpGenerate v-if="stage == 'totpGenerate'" class="loginCard" />
          <authorizeComponent v-if="stage == 'authorize'" class="loginCard" />
          <dealerSsoFinalStage v-if="stage == 'dealerSsoFinalStage'" class="loginCard" />
        </div>
      </div>
    </div>
    <footer_card />
  </div>
  <authcodeComponent />
  <fraudAlertPopup />
</template>

<script setup lang="ts">
import { useStore } from "vuex";
import { onUnmounted, computed, defineAsyncComponent, onMounted } from "vue";
const store = useStore();
import headerImg from "../../assets/header_top_new.svg";
import { getDeviceId } from "../../composables/commonFunctions.ts";
import preLoginImg from "../../assets/images/preLoginSvg.svg"
// components
const login = defineAsyncComponent(() => import("./login.vue"));
const totp = defineAsyncComponent(() => import("./totp.vue"));
const createNewPassword = defineAsyncComponent(() => import("./createNewPassword.vue"));
const otp = defineAsyncComponent(() => import("./otp.vue"));
const footer_card = defineAsyncComponent(() => import("../common/footer.vue"));
const forgot_password = defineAsyncComponent(() => import("./forgot_password.vue"));
const unblock_account = defineAsyncComponent(() => import("./unblock_account.vue"));
const forgot_passoword_verify = defineAsyncComponent(() => import("./forgot_passoword_verify.vue"));
const unblock_account_verify = defineAsyncComponent(() => import("./unblock_account_verify.vue"));
const registerTotp = defineAsyncComponent(() => import("./registerTotp.vue"));
const verifyOtp = defineAsyncComponent(() => import("./verifyOtp.vue"));

const stage = computed(() => store.getters["getLoginStage"]);
const acc_block = defineAsyncComponent(() => import("./accountBlock.vue"));
const success_msg = defineAsyncComponent(() => import("./successMsg.vue"));
const totpGenerate = defineAsyncComponent(() => import("./totpGenerate.vue"));

const authcodeComponent = defineAsyncComponent(() => import("./authCode.vue"));

const authorizeComponent = defineAsyncComponent(() => import("../common/ssoAuthrizeContent.vue"));
const fullPageLoader = defineAsyncComponent(()=> import("../common/fullPageLoader.vue"))
const fraudAlertPopup = defineAsyncComponent(() => import("../../components/fraudAlertModal.vue"))
const dealerSsoFinalStage = defineAsyncComponent(() => import("./dealerSsoFinalStage.vue"));

const getFullpageLoader = computed(() => store.state.auth.fullpageLoader)
onUnmounted(() => {
  store.commit("auth/setErrorMessage", "");
});
onMounted(async () => {
  await getDeviceId();
  store.dispatch("auth/callGetInitialCall", "login_Index");
});
</script>
