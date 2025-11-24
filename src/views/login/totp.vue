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
  <form @submit.prevent="validateOtp" name="validatetotp" id="validatetotp">
    <div class="flex flex-col items-center">
      <avatar />
      <div class="">
        <div class="pt-[34px]">
          <p for="totp" class="login_label">Enter 6 digit TOTP</p>
          <div :class="errorMessage != '' ? 'error_otp' : ''" style="display: flex; flex-direction: row">
            <v-otp-input
              ref="otpInput"
              class="space-x-[10px] focus:outline-none"
              input-classes="otp-input"
              separator=""
              v-model:value="otp"
              id="otp_input"
              :num-inputs="6"
              :should-auto-focus="true"
              pattern="[0-9]"
              inputmode="numeric"
              input-type="number"
              :conditionalClass="['one', 'two', 'three', 'four', 'five', 'six']"
              :placeholder="['', '', '', '', '', '']"
            />
          </div>
          <div class="flex justify-between items-center">
            <div class="pt-1 login_error_height">
              <errorMsg v-if="errorMessage != ''" :message="errorMessage" />
            </div>
          </div>
        </div>
        <div class="flex items-end">
          <button :disabled="otp?.length != 6 || loader" :class="otp?.length != 6 || loader ? 'cursor-not-allowed' : 'cursor-pointer'" type="submit" class="loginBtn mt-5" id="totp_btn">
            <span v-if="!loader">Verify</span>

            <icons v-else name="loader" :color="'white'" />
          </button>
        </div>
        <div class="mt-6 w-full flex justify-center items-center">
          <p class="text-base select-none">Having issues with TOTP?</p>
        </div>
        <div class="mt-3 w-full flex justify-between items-center">
          <a href="javascript:void(0)" @click="resetTotp()" class="cursor-pointer hyperLink text-base select-none">Reset TOTP</a>
          <a href="javascript:void(0)" @click="goToMobileOtp()" class="cursor-pointer hyperLink text-base select-none">Get Mobile OTP</a>
        </div>
      </div>
    </div>
  </form>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref,watch } from "vue";
import { useStore } from "vuex";
import errorMsg from "./errorMsg.vue";
const store = useStore();
import { useLogin } from "../../composables/useLogin";
const { resetError } = useLogin();
import VOtpInput from "vue3-otp-input";
const otpInput = ref<InstanceType<typeof VOtpInput> | null>(null);
const otp = ref();
const errorMessage = computed(() => store.state.auth.errorMessage);
const loader = computed(() => store.state.auth.loader);
const validateOtp  = async () => {
  if (otp.value && otp.value.length == 6 && !loader.value) {
   await store.dispatch("auth/validateTotp", otp.value).finally(()=>{
    errorMessage ? otpInput.value?.clearInput() : ''
   })
  }
}

const osType = computed(() => store.getters["auth/getOsType"]);
const goToMobileOtp = () => {
  let json = {
    userId: store.state.auth.clientCode,
    appName: store.state.auth.appName,
    osName: osType.value,
    deviceId: store.state.auth.deviceId,
    versionNo: store.state.auth.versionNo,
  };
  store.dispatch("auth/sendOtp", json);
};

const resetTotp = () => {
  store.dispatch("auth/generateTotp");
};
watch(otp, (newVal) => {
  if(newVal){
    resetError()
  }
})
onMounted(() => {
  resetError();
});

</script>
