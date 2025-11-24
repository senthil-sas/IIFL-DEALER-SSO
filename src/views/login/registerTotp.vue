<template>
  <form @submit.prevent="goToTotp()" name="totp" id="totp">
    <div class="flex flex-col items-center">
      <div class="text-[#4F4867] text-base text-center font-semibold">Scan the QR code on authenticator app</div>
      <div class="max-w-[110px] h-auto pt-5">
        <img :src="store.state.auth.qrCode" alt="#client_qr_logo" />
      </div>
      <p
        @click="copyKey()" v-tippy="{content:'Copy'}"
        class="text-center mt-5 cursor-pointer text-sm hyperLink font-semibold select-none"
      >
        Can’t scan? Copy the key.
      </p>
      <div class="pt-[50px]">
        <p for="totp" class="login_label">Enter 6 digit TOTP</p>
        <div
          :class="errorMessage ? 'error_otp' : ''"
          style="display: flex; flex-direction: row"
        >
          <v-otp-input
            ref="otpInput"
            class="space-x-[10px] focus:outline-none"
            input-classes="otp-input"
            separator=""
            v-model:value="otp"
            id="otp_input"
            @clear="resetError()"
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
            <errorMsg v-if="errorMessage" :message="errorMessage" />
          </div>
        </div>
      </div>
      <div class="pt-5 flex items-end">
        <button
          :disabled="otp?.length != 6 || loader"
          :class="
            otp?.length != 6 || loader ? 'cursor-not-allowed' : 'cursor-pointer'
          "
          @click=""
          type="submit"
          class="loginBtn"
          id="forgot_verify_btn"
        >
          <span v-if="!loader">Verify</span>

          <icons v-else name="loader" :color="'white'" />
        </button>
      </div>
    </div>
  </form>
</template>
<script lang="ts" setup>
import { computed, onMounted, ref } from "vue";
import { useStore } from "vuex";
import errorMsg from "./errorMsg.vue";
const store = useStore();
import { useLogin } from "../../composables/useLogin";
const { resetError } = useLogin();
const secretKey = computed(() => store.state.auth.secretKey);
const loader = computed(() => store.state.auth.loader);

const goToTotp = () => {
  store.dispatch("auth/enableTotp", otp.value);
};
const otp = ref("");

const errorMessage = computed(() => store.state.auth.errorMessage);
const copyKey = () => {
  navigator.clipboard.writeText(secretKey.value).then(() => {});
};
onMounted(() => {
  resetError();
});
</script>
<style>
.hei {
  height: 100%;
}
</style>
