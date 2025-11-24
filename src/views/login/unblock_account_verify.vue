<template>
  <form @submit.prevent="validateDetails" novalidate name="unblockverify" id="unblockverify">
    <div class="flex flex-col items-center">
      <h1 class="text-[#4F4867] text-2xl font-semibold">Verification</h1>
      <p class="text-[#4F4867] text-sm font-semibold text-center pt-2">
        Please enter the OTP sent to your registered<br />
        Mobile Number {{ clientMobile }}
      </p>
      <div class="pt-10">
        <label for="unblock_verify" class="label_type block text-start">Enter 6 digit OTP</label>
        <div class="relative" :class="errorMessage ? 'error_otp' : ''">
          <v-otp-input ref="otpInput" class="space-x-[10px] focus:outline-none" input-classes="otp-input" separator=""
            v-model:value="mobileOtp" id="otp_input" :num-inputs="6" @input="resetError()" :should-auto-focus="true"
            pattern="[0-9]" inputmode="numeric" input-type="number" :conditionalClass="['one', 'two', 'three', 'four', 'five', 'six']"
            :placeholder="['', '', '', '', '', '']" />
          <div class="flex justify-end items-center mt-2">
            <span class="text-[#9992B1] text-xs" v-if="timerVal == 'Resend OTP'">Didn’t receive the OTP?&nbsp;</span>
            <span class="text-[#9992B1] text-xs" v-else>Resend OTP in&nbsp;</span>
            <button type="button" :disabled="timerVal != 'Resend OTP'" id="timer_or_resend_otp_div" :class="timerVal == 'Resend OTP'
                ? 'hyperLink font-semibold cursor-pointer'
                : 'hyperLink cursor-not-allowed'
              " @click="timerVal == 'Resend OTP' ? resendOtp(resendTime) : ''"
              class="activeLink !text-end text-xs">
              {{ timerVal }}
            </button>
          </div>
          <div class="flex justify-between">
            <div class="pt-1 login_error_height">
              <errorMsg v-if="errorMessage" :message="errorMessage" />
            </div>
          </div>
          <!-- <div
            id="timer_or_resend_otp_div"
            :class="
              timerVal == 'Resend OTP'
                ? 'hyperLink font-semibold cursor-pointer'
                : 'hyperLink cursor-not-allowed'
            "
            @click="timerVal == 'Resend OTP' ? timer(resendTime) : ''"
            class="activeLink !text-end w-full text-xs pt-2"
          >
            {{ timerVal }}
          </div> -->
        </div>
      </div>
      <div class="pt-3 flex items-end">
        <button :disabled="mobileOtp?.length != 6 || loader" :class="mobileOtp?.length != 6 || loader
            ? 'cursor-not-allowed'
            : 'cursor-pointer'
          " type="submit" class="loginBtn" id="unblock_verify_btn">
          <span v-if="!loader">Verify</span>

          <icons v-else name="loader" :color="'white'" />
        </button>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { useStore } from "vuex";

import { computed, nextTick, onMounted, ref } from "vue";

const unblock_verify = ref<HTMLInputElement | null>(null);

const store = useStore();
import { useLogin } from "../../composables/useLogin";
const { resetError } = useLogin();
const clientMobile = computed(() => store.state.auth.clientMobile);
const mobileOtp = ref("");
const errorMessage = computed(() => store.state.auth.errorMessage);
const clientCode = computed(() => store.state.auth.clientCode);
const timerVal = ref("");
const resendTime = computed(() => store.getters["auth/getResendTime"]);
const clearAction = ref();
const loader = computed(() => store.state.auth.loader);

const osType = computed(() => store.getters["auth/getOsType"])
const validateDetails = () => {
  if (mobileOtp.value) {
    let json = {
      userId: clientCode.value,
      otp: mobileOtp.value,
      osName: osType.value,
      deviceId: store.state.auth.deviceId,
      appName: store.state.auth.appName,
    };
    store.dispatch("auth/unblockValidateOtp", json);
  }
};
const resendOtp = (resendTime: number) => {
  store.commit("auth/setResendCount");
  timer(resendTime);
  store.dispatch("auth/unblockAccount", store.state.auth.otpData);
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
onMounted(() => {
  timer(resendTime.value);

  nextTick(() => {
    if (unblock_verify.value) {
      unblock_verify.value.focus();
    }
  });
  resetError();
});
</script>
