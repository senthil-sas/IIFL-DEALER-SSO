<template>
  <form @submit.prevent="validateDetails()" novalidate name="forgotpassword" id="forgotpassword">
    <div class="flex flex-col justify-center items-center">
      <h1 class="text-[#4F4867] text-2xl font-semibold">Verification</h1>
      <!-- <p class="text-[#4F4867] text-sm font-semibold text-center pt-2">
        Please enter the OTP sent to your registered <br />
        Mobile Number {{ clientMobile }}
      </p> -->
      <div class="text-center max-w-[340px] text-[#4F4867] text-sm pt-2">
      <span>
        <span class="font-semibold">Enter OTP sent to Email ID </span>
        <span class="font-bold">{{ clientMailId }}</span>
        <span class="font-semibold"> & Mobile No. </span>
        <span class="font-bold">{{ clientMobile }}</span>
      </span>
    </div>

      <div class="pt-10">
        <div class="">
          <p for="totp" class="login_label">Enter 6 digit OTP</p>
          <div
            style="display: flex; flex-direction: row"
            :class="errorMessage ? 'error_otp' : ''"
          >
            <v-otp-input
              ref="otpInput"
              class="space-x-[10px] focus:outline-none"
              input-classes="otp-input"
              separator=""
              @input="handleInput()"
              v-model:value="mobileOtp"
              id="otp_input"
              :num-inputs="6"
              pattern="[0-9]"
              inputmode="numeric"
              input-type="number"
              :should-auto-focus="true"
              :conditionalClass="['one', 'two', 'three', 'four', 'five', 'six']"
              :placeholder="['', '', '', '', '', '']"
            />
          </div>
          <div class="flex justify-end items-center mt-2">
            <span class="text-[#9992B1] text-xs" v-if="timerVal == 'Resend OTP'">Didn’t receive the OTP?&nbsp;</span>
            <span class="text-[#9992B1] text-xs" v-else>Resend OTP in&nbsp;</span>
            <button type="button" :disabled="timerVal != 'Resend OTP'"
              id="timer_or_resend_otp_div"
              :class="
                timerVal == 'Resend OTP'
                  ? 'hyperLink font-semibold cursor-pointer'
                  : 'hyperLink cursor-not-allowed'
              "
              @click="timerVal == 'Resend OTP' ? resendOtp(resendTime) : ''"
              class="activeLink !text-end text-xs"
            >
              {{ timerVal }}
            </button>
          </div>
          <div class="flex justify-between">
            <div class="pt-1 login_error_height">
              <errorMsg v-if="errorMessage" :message="errorMessage" />
            </div>
          </div>
        </div>
      </div>
      <div class="pt-3 flex items-end">
        <button
          :disabled="mobileOtp?.length != 6 || loader"
          type="submit"
          class="loginBtn"
          :class="
            mobileOtp?.length != 6 || loader
              ? 'cursor-not-allowed'
              : 'cursor-pointer'
          "
          id="forgot_verify_btn"
        >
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
import errorMsg from "./errorMsg.vue";
const forgot_verify = ref<HTMLInputElement | null>(null);

const store = useStore();
import { useLogin } from "../../composables/useLogin";
const { resetError } = useLogin();
const mobileOtp = ref("");

const timerVal = ref("");
const resendTime = computed(() => store.getters["auth/getResendTime"]);
const clearAction = ref();
const clientCode = computed(() => store.state.auth.clientCode);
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
    store.dispatch("auth/verifyForgotPassword", json);
    //
  }
};
//const errorMessage = ref("Wrong OTP entered");
const errorMessage = computed(() => store.state.auth.errorMessage);
const loader = computed(() => store.state.auth.loader);
const resendOtp = (remaining: number) => {
  store.commit("auth/setResendCount");
  store.dispatch("auth/forgotPassword", store.state.auth.otpData);
  timer(remaining);
};
const clientMobile = computed(() => store.state.auth.clientMobile);
const clientMailId = computed(() => store.getters["auth/getClientEmailId"])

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

const handleInput = () => {
  resetError();
};
onMounted(() => {
  timer(resendTime.value);

  nextTick(() => {
    if (forgot_verify.value) {
      forgot_verify.value.focus();
    }
  });
  resetError();
});
</script>
