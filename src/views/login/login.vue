<template>
  <form name="loginform" id="loginform" autocomplete="off" @submit.prevent="validateDetails">
    <div class="login_head text-center font-semibold">
      <div class="">Login to {{ ssoAppDetails ? ssoAppDetails.appName : "IIFL Markets" }}</div>
    </div>
    <div class="pt-10 flex flex-col items-center justify-center">
      <div class="">
        <label for="user" class="login_label flex">Email / Mobile / Client ID / PAN</label>
        <input type="text" ref="user" name="user" id="user" @input="handleInput" v-model="userId" maxlength="50"
          class="inputBox mt-[10px]" max="50" autocomplete="off" :class="errorMessage != '' && errorOn == 'userId'
              ? 'error_input_border'
              : 'login_input_border'
            " />
      </div>
      <div class="pt-4">
        <label for="pass" class="label_type block text-start">Password</label>
        <div class="relative">
          <input
            :type="passwordType == 'hide' ? 'password' : 'text'"
            v-model="password"
            ref="pass"
            name="pass"
            id="pass"
            maxlength="12"
            class="inputBox login_input_border mt-1 pr-10"
            autocomplete="new-password"
            :class="errorMessage != '' && errorOn == 'password' ? 'error_input_border' : 'login_input_border'"
          />
          <button type="button" @click="changePassType()" class="absolute top-[18px] right-4 cursor-pointer">
            <icons v-if="passwordType == 'hide'" classStr="" name="eyeClose" height="12px" width="16px" />
            <icons v-if="passwordType == 'show'" classStr="" name="eyeOpen" height="12px" width="16px" />
          </button>
        </div>
        <div class="pt-1 pl-1 login_error_height flex justify-end">
          <!-- <div class="">
            <errorMsg
              class="flex flex-wrap"
              v-if="errorMessage && errorOn == 'password'"
              :message="errorMessage"
            />
          </div> -->

          <a href="javascript:void(0)" class="text-end cursor-pointer text-[11px] hyperLink font-semibold select-none" @click="forgotPass">Change / Forgot Password?</a>
        </div>
        <div class="flex justify-between">
          <div class="pt-1 login_error_height max-h-[50px] max-w-[290px]">
            <errorMsg v-if="errorMessage" :message="errorMessage" />
          </div>
        </div>
      </div>
      <div class="pt-[20px] flex items-end">
        <button :disabled="!userId || !password || loader"
          :class="!userId || !password || loader ? 'cursor-not-allowed' : 'cursor-pointer'" type="submit" class="loginBtn"
          id="user_btn">
          <span v-if="!loader">Login</span>

          <icons v-else name="loader" :color="'white'" />
        </button>
      </div>
    </div>
    <createAcc />
  </form>
</template>

<script lang="ts" setup>
import { ref, nextTick, onMounted, defineAsyncComponent, computed, onUnmounted } from "vue";
import { useStore } from "vuex";
const store = useStore();
import { useLogin } from "../../composables/useLogin";

const { resetError } = useLogin();
const user = ref<HTMLInputElement | null>(null);
const pass = ref<HTMLInputElement | null>(null);
const errorMsg = defineAsyncComponent(() => import("./errorMsg.vue"));
const errorMessage = computed(() => store.state.auth.errorMessage);
const errorOn = computed(() => store.state.auth.errorOn);
const loader = computed(() => store.state.auth.loader);
const userId = computed({
  get() {
    return store.state.auth.clientCode;
  },
  set(value: any) {
    store.commit("auth/setClientCode", value);
  },
});
const passwordType = ref("hide");
const password = ref("");
const validateDetails = async () => {
  resetError();
  if (userId.value && password.value) {
    await store.dispatch("auth/validatePassword", { userId: userId.value, password: password.value });
  }
};
const handleInput = (event:any) => {
  const cursorPosition = event.target.selectionStart;
  userId.value = userId.value.toUpperCase();

  // Re-position the cursor back to the correct location
  nextTick(() => {
    event.target.setSelectionRange(cursorPosition, cursorPosition);
  });

  resetError();
};
function changePassType() {
  if (passwordType.value == "hide") {
    passwordType.value = "show";
  } else {
    passwordType.value = "hide";
  }
}
const forgotPass = () => {
  store.commit("setLoginStage", "forgotPassword");
};
const ssoAppDetails = computed(() => store.state.auth.ssoAppDetails);
onMounted(() => {
  nextTick(() => {
    if (user.value) {
      user.value.focus();
    }
    if (userId.value && pass.value) {
      pass.value.focus();
    }
  });
  resetError();
});
onUnmounted(() => {
  store.commit("auth/setErrorMessage", "");
});
</script>
