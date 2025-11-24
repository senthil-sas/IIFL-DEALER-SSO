<template>
  <form name="multipleUserLogin" id="multipleUserLogin" class="flex flex-col items-center" @submit.prevent="validateDetails">
    <div class="login_head text-center font-semibold pb-2">
      Multiple IDs Mapped
    </div>
    <div class="pt-5">
      <div class="">
        <label for="userId_btn" class="login_label">Enter Client ID</label>
        <input type="text" ref="user" name="user" id="user" @input="handleInput()" v-model="userId" maxlength="50"
          class="inputBox mt-[10px]" max="50" autocomplete="off" :class="userId == 'error' ? 'error_input_border' : 'login_input_border'
            " />
        <div class="pt-1 pl-1 login_error_height">
          <div class="pt-1 pl-1 login_error_height flex justify-between items-center">
            <div>
              <errorMsg v-if="errorMessage != '' && errorOn == 'userId'" :message="errorMessage" />
            </div>
          </div>
        </div>
      </div>
      <div class="pt-4">
        <label for="pass" class="label_type block text-start">Password</label>
        <div class="relative">
          <input :type="passwordType == 'hide' ? 'password' : 'text'" v-model="password" ref="pass"
            @input="handleInput()" name="pass" id="pass" maxlength="30" class="inputBox login_input_border mt-1 pr-10"
            autocomplete="off" :class="errorMessage != '' && errorOn == 'password'
                ? 'error_input_border'
                : 'login_input_border'
              " />
          <span @click="changePassType()">
            <icons v-if="passwordType == 'hide'" classStr="absolute top-[18px] right-4 cursor-pointer" name="eyeClose"
              height="12px" width="16px" />
            <icons v-if="passwordType == 'show'" classStr="absolute top-[18px] right-4 cursor-pointer" name="eyeOpen"
              height="12px" width="16px" />
          </span>
        </div>
        <div class="pt-1 pl-1 login_error_height flex justify-between">
          <div class="">
            <errorMsg class="flex flex-wrap" v-if="errorMessage && errorOn == 'password'" :message="errorMessage" />
          </div>

          <a href="javascript:void(0)" class="text-end cursor-pointer text-[11px] hyperLink font-semibold select-none" @click="forgotPass">
            Forgot Password?
          </a>
        </div>
      </div>
      <div class="pt-[20px] flex items-end">
        <button :disabled="loader || !userId || !password" :class="loader ? 'cursor-not-allowed' : 'cursor-pointer'"
          type="submit" class="loginBtn" id="user_btn">
          <span v-if="!loader">Next</span>

          <icons v-else name="loader" :color="'white'" />
        </button>
      </div>
    </div>

    <createAcc />
  </form>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from "vue";
import { useStore } from "vuex";

const store = useStore();
import { useLogin } from "../../composables/useLogin";
const { resetError } = useLogin();
const userId = ref("");
const errorMessage = computed(() => store.state.auth.errorMessage);
const errorOn = computed(() => store.state.auth.errorOn);
const validateDetails = () => {
  if (userId.value && password.value) {
    let json = {
      userId: userId.value,
      password: password.value,
    };
    store.dispatch("auth/validatePassword", json);
  }
};
const passwordType = ref("hide");
const password = ref("");
const loader = computed(() => store.state.auth.loader);
const handleInput = () => {
  userId.value = userId.value.toUpperCase();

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

onMounted(() => {
  resetError();
});
</script>
