<template>
  <form @submit.prevent="validateOtp" name="createtotp" id="createtotp">
    <div class="flex flex-col items-center">
      <avatar />
      <div class="">
        <div class="pt-[30px]">
          <p for="totp" class="login_label">Enter 6 digit OTP</p>
          <div :class="errorMessage != '' ? 'error_otp' : ''" style="display: flex; flex-direction: row">
            <v-otp-input ref="otpInput" class="space-x-[10px] focus:outline-none" input-classes="otp-input" separator=""
              v-model:value="otp" id="otp_input" :num-inputs="6" :should-auto-focus="true" pattern="[0-9]"
              inputmode="numeric"
              input-type="number"
              :conditionalClass="['one', 'two', 'three', 'four', 'five', 'six']"
              :placeholder="['', '', '', '', '', '']" />
          </div>
          <div class="pt-1 ">
              <errorMsg class="flex flex-wrap" v-if="errorMessage != ''" :message="errorMessage" />
            </div>
            <div class="flex justify-end items-center mt-2">
              <span class="text-[#9992B1] text-xs" v-if="timerVal == 'Resend OTP'">Didn’t receive the OTP?&nbsp;</span>
            <span class="text-[#9992B1] text-xs" v-else>Resend OTP in&nbsp;</span>
            <button type="button" :disabled="timerVal != 'Resend OTP'" href="javascript:void(0)" id="timer_or_resend_otp_div" :class="timerVal == 'Resend OTP'
                ? 'hyperLink font-semibold cursor-pointer'
                : 'hyperLink cursor-not-allowed'
              " @click="timerVal == 'Resend OTP' ? resendOtp(resendTime) : ''"
              class="activeLink !text-end text-xs whitespace-nowrap">
              {{ timerVal }}
            </button>
          </div>
        </div>
        <div class="flex items-end">
          <button :disabled="otp?.length != 6 || loader" :class="otp?.length != 6 || loader
              ? 'cursor-not-allowed'
              : 'cursor-pointer'
            " type="submit" class="loginBtn mt-8" id="totp_btn">
            <span v-if="!loader">Verify</span>
            <icons v-else name="loader" :color="'white'" />
          </button>
        </div>
        <!-- <p class="pt-7 w-full flex justify-center text-[#726B89] text-base">
          Having issues with Mobile OTP?
        </p> -->
        <!-- <div class="pt-1 w-full flex justify-center gap-1 items-center">
          <p class="cursor-pointer text-base hyperLink font-semibold select-none" @click="registerTOTP()">
            <span>Register TOTP</span>
          </p>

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
          </button>
        </div> -->
      </div>
    </div>
  </form>
</template>

<script lang="ts" setup>
import { computed, nextTick, onMounted, ref, watch } from "vue";
import errorMsg from "./errorMsg.vue";
const totp = ref<HTMLInputElement | null>(null);
import { useStore } from "vuex";
const store = useStore();
import { useLogin } from "../../composables/useLogin";
const { resetError } = useLogin();
const errorMessage = computed(() => store.state.auth.errorMessage);
// const clientCode = store.state.auth.clientCode;
const timerVal = ref("");
const resendTime = computed(() => store.getters["auth/getResendTime"]);
const clearAction = ref();
const otp = ref();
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
const loader = computed(() => store.state.auth.loader);
const resendOtp = (resendTime: number) => {
  store.commit("auth/setResendCount");
  timer(resendTime);
  registerTOTP();
};
function validateOtp() {
  resetError();
  if (otp.value && otp.value.length == 6) {
    store.dispatch("auth/getScanner", otp.value);
  }
}

const registerTOTP = () => {
  store.dispatch("auth/generateTotp");
};
onMounted(() => {
  timer(resendTime.value);
  nextTick(() => {
    if (totp.value) {
      totp.value.focus();
    }
    // Focus on input field when component is mounted
  });
  resetError();
});

watch(otp, () => {
  resetError();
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
