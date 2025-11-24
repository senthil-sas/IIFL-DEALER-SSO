<!-- <style>
.otp-input {
  width: 40px;
  height: 40px;
  padding: 5px;
  font-size: 16px;
  text-align: center;

  @apply focus:outline-none border-[#D6D0E8] border-[1px] rounded-[8px] mt-1;
}

.otp-input::-webkit-inner-spin-button,
.otp-input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style> -->

<template>
  <form @submit.prevent="validateOtp" name="validateotp" id="validateotp">
    <div class="flex flex-col items-center">
      <avatar />
      <div class="">
        <div class="pt-[50px]">
          <p for="totp" class="login_label">Enter 6 digit OTP</p>
          <div style="display: flex; flex-direction: row">
            <v-otp-input
              ref="otpInput"
              @input="handleInput()"
              class="space-x-[10px] focus:outline-none"
              input-classes="otp-input"
              separator=""
              v-model:value="otp"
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
          <div
            id="timer_or_resend_otp_div"
            :class="
              timerVal == 'Resend OTP'
                ? 'hyperLink font-semibold cursor-pointer'
                : 'hyperLink'
            "
            @click="timerVal == 'Resend OTP' ? timer(resendTime) : ''"
            class="activeLink !text-end w-full text-xs pt-2"
          >
            {{ timerVal }}
          </div>
        </div>
        <button type="submit" class="loginBtn mt-8" id="totp_btn">
          <span v-if="!loader">Continue</span>

          <icons v-else name="loader" :color="'white'" />
        </button>
      </div>
      <createAcc />
    </div>
  </form>
</template>

<script lang="ts" setup>
import { computed, nextTick, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();
import { useStore } from "vuex";
const totp = ref<HTMLInputElement | null>(null);
const store = useStore();
const timerVal = ref("");
const resendTime = computed(() => store.getters["auth/getResendTime"]);
const clearAction = ref();
const otp = ref();

const loader = computed(() => store.state.auth.loader);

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
  timerVal.value = "Resend OTP in " + remaining + " sec";

  if (remaining > 0) {
    clearAction.value = setTimeout(() => {
      timer(remaining - 1);
    }, 1000);
  } else {
    timerVal.value = "Resend OTP";
    clearTimeout(clearAction.value);
  }
}

function validateOtp() {
  if (otp.value && otp.value.length == 6) {
    router.push("/home");
  }
}
const handleInput = () => {
  store.commit("auth/setErrorMessage", "");
};
onMounted(() => {
  timer(resendTime.value);
  nextTick(() => {
    if (totp.value) {
      totp.value.focus();
    }
    // Focus on input field when component is mounted
  });
  store.commit("auth/setErrorMessage", "");
});
</script>
