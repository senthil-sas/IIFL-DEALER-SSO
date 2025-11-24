<template>
  <form @submit.prevent="validateOtp" name="otp" id="otp">
    <div class="flex flex-col items-center">
      <avatar />
      <div class="">
        <div class="pt-5">
          <p for="totp" class="login_label">Enter 6 digit OTP</p>
          <div :class="errorMessage != '' ? 'error_otp' : ''" style="display: flex; flex-direction: row">
            <v-otp-input ref="otpInput" class="space-x-[10px] focus:outline-none" input-classes="otp-input" separator=""
              v-model:value="otp" id="otp_input" :num-inputs="6" :should-auto-focus="true"
              input-type="number" pattern="[0-9]" inputmode="numeric" :conditionalClass="['one', 'two', 'three', 'four', 'five', 'six']"
              :placeholder="['', '', '', '', '', '']" @keyup.enter="validateOtp"/>
          </div>
          <div class="flex items-center justify-end mt-2">
            <span class="text-[#9992B1] text-xs" v-if="timerVal == 'Resend OTP'">Didn’t receive the OTP?&nbsp;</span>
            <span class="text-[#9992B1] text-xs" v-else>Resend OTP in&nbsp;</span>
            <button type="button" :disabled="timerVal != 'Resend OTP'" href="javascript:void(0)" id="timer_or_resend_otp_div" :class="timerVal == 'Resend OTP'
                ? 'hyperLink font-semibold cursor-pointer'
                : 'hyperLink cursor-not-allowed'
              " @click="timerVal == 'Resend OTP' ? resendOtp(resendTime) : ''"
              class="activeLink justify-end text-xs whitespace-nowrap">
              {{ timerVal }}
            </button>  
          </div>
          <div class="pt-1 login_error_height">
            <errorMsg v-if="errorMessage != ''" :message="errorMessage" />
          </div>
        </div>
        <div class="flex items-end">
          <button :disabled="otp?.length != 6 || loader" :class="otp?.length != 6 || loader
              ? 'cursor-not-allowed'
              : 'cursor-pointer'
            " type="submit" class="loginBtn mt-4" id="totp_btn">
            <span v-if="!loader">Verify</span>

            <icons v-else name="loader" :color="'white'" />
          </button>
        </div>
        <p class="pt-7 w-full flex justify-center text-[#726B89] text-base">
          Having issues with Mobile OTP?
        </p>
        <div class="pt-1 w-full flex justify-center gap-1 items-center ">
          <button type="button" href="javascript:void(0)" class="cursor-pointer text-base hyperLink font-semibold select-none" @click="registerTOTP()">
            Register TOTP
          </button>

          <button v-tippy="{
            content: `<div class='secondaryColor'>TOTP stands for Time-based One-Time Passwords and is a common form of two-factor authentication (2FA).</div>`,
            placement: 'top',
            theme: 'custom-tooltip',
            trigger: 'click',

            interative: true,
            html: true,
            allowHTML: true,
            hideOnClick: 'toggle',
          }" type="button"
            class="inline-block text-white font-medium text-xs leading-tight uppercase rounded focus:outline-none focus:ring-0 transition duration-150 ease-in-out has-tooltip">
            <icons :name="'totpInfo'"></icons>
            <!--  -->
          </button>
        </div>
      </div>
    </div>
  </form>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref, watch } from "vue";
import errorMsg from "./errorMsg.vue";
import VOtpInput from "vue3-otp-input";
const otpInput = ref<InstanceType<typeof VOtpInput> | null>(null);
import { useStore } from "vuex";
const store = useStore();
import { useLogin } from "../../composables/useLogin";
const { resetError } = useLogin();
const errorMessage = computed(() => store.state.auth.errorMessage);
const timerVal = ref("");
const resendTime = computed(() => store.getters["auth/getResendTime"]);
const clearAction = ref();
const otp = ref();
const resendOtp = (resendTime: number) => {
  store.commit("auth/setResendCount");
  store.dispatch("auth/sendOtp", store.state.auth.otpData);
  timer(resendTime);
};
// function timer(remaining: number) {
  
//   var time;
//   var s: any = remaining % 60;
//   time = "Resend OTP in " + s + " sec";
//   remaining -= 1;

//   if (remaining >= 0) {
//     clearAction.value = setTimeout(() => {
//       timer(remaining);
//     }, 1000);
//   } else {
//     time = "Resend OTP";
//     clearTimeout(clearAction.value);
//   }
//   timerVal.value = time;
// }

function timer(remaining: number) {
  timerVal.value = remaining + " sec";

  if (remaining > 0) {
    clearAction.value = setTimeout(() => {
      timer(remaining - 1);
    }, 1000);
  } else {
    timerVal.value = "Resend OTP";
    clearTimeout(clearAction.value);
  }
}


const validateOtp = async () => {
  store.commit("auth/setErrorMessage", "");
  if (otp.value && otp.value.length == 6 && !loader.value) {
   await store.dispatch("auth/validateOtp", otp.value).finally(()=>{
    if(errorMessage.value){
      otpInput.value?.clearInput()
    }
   })
  }
}
const registerTOTP = () => {
  store.dispatch("auth/generateTotp");
  // store.commit("setLoginStage", "totpGenerate");
};
const loader = computed(() => store.state.auth.loader);
watch(otp, (newVal) => {
  if(newVal){
    resetError()
  }
})
onMounted(() => {
  resetError();
  timer(resendTime.value);
  
});
</script>
<style>
.tippy-box[data-theme~="custom-tooltip"] {
  background-color: #e6e6e6;
  /* Change background color */
  border-radius: 8px;
  /* Increase border radius */
  width: 240px;
  font-size: 11px;
  color: black;
  /* Text color */
  padding: 5px;
  /* Padding inside the tooltip */
  /* Font size */
}

.tippy-box[data-theme~="custom-tooltip"] .tippy-arrow {
  color: #e6e6e6 !important;
}

.zi-1000 {
  pointer-events: auto;
}

.tippy-box[data-theme~="custom-tooltip"] .tippy-content {
  pointer-events: auto;
  /* Make the content inside the tooltip interactive */
}
</style>
