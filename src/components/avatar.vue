<template>
  <div class="font-semibold login_head">
    <!-- <div class="text-[20px] text-center">Hello,</div> -->
    <div class="mb-2 text-center">
      {{ getStageHeader }}
    </div>
    <div class="text-xl">{{ clientName }}</div>
  </div>
  <div class="pt-1 text-[#726B89] text-sm font-semibold">
    <!-- ({{
      stage == "otp" ||
      stage == "forgotPasswordVerify" ||
      stage == "unblockAccountVerify"
        ? clientMobile
        : clientCode
    }}) -->
    <div class="text-center max-w-[340px]" v-if="isVerifyPage">
      <span>
        <span class="font-semibold">Enter OTP sent to Email ID </span>
        <span class="font-bold">{{ clientMailId }}</span>
        <span class="font-semibold"> & Mobile No. </span>
        <span class="font-bold">{{ clientMobile }}</span>
      </span>
    </div>
    <div class="text-center max-w-[340px]" v-else-if="stage == 'totp'">
      Enter TOTP visible on your Authenticator app
    </div>
    <div v-else>
      {{ clientCode }}
    </div>
  </div>
</template>
<script lang="ts" setup>
import { computed } from "vue";
import { useStore } from "vuex";
const store = useStore();
const clientName = computed(() => store.state.auth.clientName);
const clientCode = computed(() => store.state.auth.clientCode);
const clientMobile = computed(() => store.state.auth.clientMobile);
const clientMailId = computed(() => store.getters["auth/getClientEmailId"])

const stage = computed(() => store.getters["getLoginStage"]).value;

const isVerifyPage = computed(() => stage == 'otp' || stage == 'forgotPasswordVerify' || stage == 'unblockAccountVerify' || stage == 'totpGenerate')

const getStageHeader = computed(() => {
  let header = 'Hello,'
  if(stage == 'otp') {
    header = 'Verify OTP to Login' 
  } else if(stage == 'totp') {
    header = 'Authenticate TOTP to login'
  } else if(stage == 'totpGenerate') {
    header = 'Verify OTP to Enable TOTP'
  }
  return header
})
</script>
