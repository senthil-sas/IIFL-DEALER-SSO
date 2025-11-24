<template>
  <form action="" @submit.prevent="validateDetails" name="createnewpassword" id="createnewpassword">
    <div class="flex flex-col items-center">
      <h1 class="text-[#4F4867] text-2xl font-semibold">Set New Password</h1>

      <p class="text-[#4F4867] text-sm font-semibold text-center pt-1">
        Please enter a new password
      </p>

      <div class="pt-8">
        <label for="newPasswordRef" class="login_label flex">New Password</label>

        <div class="relative mb-3">
          <input :type="newPasswordType == 'hide' ? 'password' : 'text'" ref="newPasswordRef" name="newPasswordRef"
            maxlength="12" id="newPasswordRef" v-model="newPassword" @input="strengthValidation(), enableButton()"
            @keypress="keyPress($event)" class="inputBox mt-[10px] pr-10 login_input_border" autocomplete="off" />

          <button type="button" @click="changePassType()" class="absolute top-[18px] right-4">
            <icons v-if="newPasswordType == 'hide'" classStr="cursor-pointer"
              name="eyeClose" height="12px" width="16px" />

            <icons v-if="newPasswordType == 'show'" classStr="cursor-pointer" name="eyeOpen"
              height="12px" width="16px" />
          </button>
        </div>

        <div class="grid text-xs text-[#C2BFCD] grid-cols-2 py-1 justify-between min-h-3" >
          <div v-if="newPassword" v-for="(item, index) in validationArray" class="mb-1" :class="{ 'col-span-2' : index == 4}">
            <div class="flex gap-1 items-center">
              <icons :name="'tick'" :color="item.active ? '#5438A0' : '#C2BFCD'"></icons>
              <span class="whitespace-nowrap" :class="item.active ? 'font-semibold text-[#9992B1]' : 'text-[#C2BFCD]'">{{ item.name }}</span>
            </div>
          </div>
        </div>

        <div class="mt-2">
          <label for="confirmPasswordRef" class="login_label flex">Confirm Password</label>
          <div class="relative">
            <input :type="confirmPasswordType == 'hide' ? 'password' : 'text'" ref="confirmPasswordRef"
              name="confirmPasswordRef" id="confirmPasswordRef" @input="resetError(), enableButton()" :class="isShowedErrorMsg() ? 'error_input_border' : 'login_input_border'"
              @keypress="keyPress($event)" v-model="confirmPassword" class="inputBox mt-[10px]"
              maxlength="12" autocomplete="off" />
            <button type="button" @click="changeConfirmPassType()" class="absolute top-[18px] right-4">
              <icons v-if="confirmPasswordType == 'hide'" classStr="cursor-pointer"
                name="eyeClose" height="12px" width="16px" />
              <icons v-if="confirmPasswordType == 'show'" classStr="cursor-pointer"
                name="eyeOpen" height="12px" width="16px" />
            </button>
          </div>

          <div class="pt-1 pl-1 login_error_height max-h-[50px]">
            <errorMsg class="flex flex-wrap" v-if="isShowedErrorMsg()" :message="errorMessage ? errorMessage : confirmErrorMessage" />

            <div v-if="
              confirmPassword != '' &&
              confirmPassword == newPassword &&
              errorMessage == ''
            " class="flex gap-1 items-center">
              <icons :name="'tick'" :color="'#1F921B'"></icons>
              <span class="text-[#1F921B] text-xs font-semibold select-none">Password matched!</span>
            </div>
          </div>
        </div>

        <div class="pt-5 flex items-end">
          <button type="submit" class="loginBtn" :disabled="validationCondition || loader" :class="validationCondition || loader
              ? 'cursor-not-allowed'
              : 'cursor-pointer'
            " id="user_btn">
            <span v-if="!loader">Set Password </span>

            <icons v-else name="loader" :color="'white'" />
          </button>
        </div>
      </div>
    </div>
  </form>
</template>

<script lang="ts" setup>
import { ref, nextTick, onMounted, defineAsyncComponent, computed } from "vue";

import { useStore } from "vuex";

const store = useStore();
import { useLogin } from "../../composables/useLogin";
import { passwordValidation, ValidationType } from "../../composables/passwordValidation"
const { containsSpaceOrDot, containsNumber, containsSpecialChar, containsUpperCase, containsLowerCase, keyPress, validationArrayVal } = passwordValidation()
const { resetError } = useLogin();
const newPasswordRef = ref<HTMLInputElement | null>(null);

const newPassword = ref("");

const confirmPassword = ref("");

const confirmErrorMessage = ref("Password does not match");
const newPasswordType = ref("hide");
const errorMessage = computed(() => store.state.auth.errorMessage);
const confirmPasswordType = ref("hide");
const errorMsg = defineAsyncComponent(() => import("./errorMsg.vue"));
const loader = computed(() => store.state.auth.loader);
const validationCondition = ref(true);

const validateDetails = () => {
  store.dispatch("auth/resetPassword", newPassword.value);
};

const validationArray = ref(validationArrayVal);


const strengthValidation = () => {
  resetError();
  if (newPassword.value == "") {
    validationArray.value.forEach((el: any) => {
      el.active = false;
    });
  }

  const lengthValid =
    newPassword.value.length >= 8 && newPassword.value.length <= 12;
  const hasUpperCase = containsUpperCase(newPassword.value);
  const hasLowerCase = containsLowerCase(newPassword.value);
  const hasSpecialChar = containsSpecialChar(newPassword.value);

  const hasNumber = containsNumber(newPassword.value);

  const hasSpaceOrDot = containsSpaceOrDot(newPassword.value);

  const validations: Record<ValidationType, boolean> = {
    character: lengthValid,
    number: hasNumber,
    spaceAndDots: !hasSpaceOrDot,
    upperCase: hasUpperCase,
    lowerCase: hasLowerCase,
    specialChar: hasSpecialChar,
  };

  validationArray.value.forEach((el: any) => {
    if (validations.hasOwnProperty(el.value)) {
      el.active = validations[el.value as ValidationType];
    }
  });
};


function changePassType() {
  if (newPasswordType.value == "hide") {
    newPasswordType.value = "show";
  } else {
    newPasswordType.value = "hide";
  }
}

function changeConfirmPassType() {
  if (confirmPasswordType.value == "hide") {
    confirmPasswordType.value = "show";
  } else {
    confirmPasswordType.value = "hide";
  }
}

const isShowedErrorMsg = () =>{
  return ((confirmPassword.value != newPassword.value && confirmPassword.value != '') || errorMessage.value)
}


onMounted(() => {
  nextTick(() => {
    if (newPasswordRef.value) {
      newPasswordRef.value.focus();
    }
  });
  resetError();
});

const enableButton = () => {
  if (newPassword.value != "" && confirmPassword.value == newPassword.value) {
    let bool = false;

    validationArray.value.forEach((el) => {
      if (!el.active) {
        bool = true;
      }
    });

    validationCondition.value = bool;
  } else {
    validationCondition.value = true;
  }
};
</script>
