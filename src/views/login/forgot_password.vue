<template>
  <form @submit.prevent="validateDetails" name="forgotpassword" id="forgotpassword">
    <div class="login_head text-center font-semibold flex gap-10 items-center">
      <a href="javascript:void(0)" @click="backToLogin()" class="cursor-pointer">
        <icons :name="'leftArrow'" />
      </a>
      <div class="">Forgot Password</div>
    </div>
    <div class="login_subHead text-sm leading-5 text-center pt-2 font-semibold text-[#726B89]">
      <!-- Reset your password with valid data -->
      Verify the details to reset your password
    </div>
    <div class="pt-6 flex flex-col items-center justify-center">
      <div class="">
        <label for="user" class="login_label flex">Dealer ID</label>
        <input
          type="text"
          ref="user"
          name="user"
          id="user"
          @input="handleInput('userId')"
          v-model="userId"
          maxlength="50"
          class="inputBox mt-[10px] login_input_border"
          max="50"
          autocomplete="off"
          v-alphaNumeric-only
        />
        <div class="pt-1 pl-1 login_error_height"></div>
      </div>
      <div class="mt-2">
        <label for="pan" class="login_label flex">PAN Number</label>
        <input
          type="text"
          ref="pan"
          name="pan"
          @input="handleInput('pan')"
          id="pan"
          v-model="panNumber"
          maxlength="10"
          class="inputBox mt-[10px] login_input_border"
          max="50"
          autocomplete="off"
          v-alphaNumeric-only
        />
        <div class="pt-1 pl-1 login_error_height">
          <errorMsg v-if="errorMessage" :message="errorMessage" />
        </div>
      </div>
      <!-- <div class="mt-2">
        <label for="dob_forgot" class="login_label flex"
          >Enter Date Of Birth</label
        >
        <VDatePicker
          :max-date="maxDate"
          v-model="dob"
          mode="date"
          :popover="popover"
          :masks="{
            input: 'DD/MM/YYYY',
            modelValue: 'DD/MM/YYYY',
          }"
        >
          <template v-slot="{ togglePopover, inputValue, inputEvents }">
            <div
              class="flex items-center justify-between inputBox login_input_border bg-white mt-[10px] cursor-pointer"
              @click="togglePopover()"
            >
              <input
                :value="inputValue"
                placeholder="DD/MM/YYYY"
                v-on="inputEvents"
                id="dob_forgot"
                @keypress="keypressDatePicker($event)"
                maxlength="10"
                class="w-full outline-none cursor-pointer date-input"
                autocomplete="off"
                @input="resetError()"
              />
              <button
                type="button"
                class="flex justify-center items-center bg-accent-100 hover:bg-accent-200 text-accent-700"
              >
                <icons :name="'datePicker'" />
              </button>
            </div>
          </template>
        </VDatePicker>

        
      </div> -->
      <div class="pt-[10px] flex items-end">
        <button
          :disabled="!isValidInput || loader"
          type="submit"
          class="loginBtn"
          id="user_btn"
        >
          <span v-if="!loader">Get OTP</span>
          <icons v-else name="loader" :color="'white'" />
        </button>
      </div>
    </div>
    <!-- <backToLogin /> -->
  </form>
</template>

<script setup lang="ts">
import {
  ref,
  onMounted,
  nextTick,
  defineAsyncComponent,
  computed,
  onUnmounted,
} from "vue";
import { useStore } from "vuex";
const store = useStore();
import {
  isValidPAN,
  isValidEmail,
  isValidClientID,
} from "../../composables/validations";
import { useLogin } from "../../composables/useLogin";
// import { debounce } from "lodash";
const { resetError } = useLogin();
const user = ref<HTMLInputElement | null>(null);
const userId = ref("");
const panNumber = ref("");
const errorMessage = computed(() => store.state.auth.errorMessage);
// const invalidPan = ref(false);
// const panErrorMessage = ref("Invalid PAN Number");

const isValidInput = computed(() => {
  return (
    userId.value &&
    panNumber.value &&
    isValidPAN(panNumber.value) &&
    (isValidEmail(userId.value) || isValidClientID(userId.value))
  );
});
const osType = computed(() => store.getters["auth/getOsType"])
const validateDetails = async () => {
  if (isValidInput) {
    let json = {
      userId: userId.value,
      pan: panNumber.value,
      // dob: formatDate(dob.value),
      osName: osType.value,
      deviceId: store.state.auth.deviceId,
      appName: store.state.auth.appName,
    };
    await store.dispatch("auth/forgotPassword", json).finally(() => {
      userId.value = panNumber.value = "";
      // dob.value = "";
    });
  } else if (!isValidPAN(panNumber.value)) {
    store.commit("auth/setErrorMessage", "Invalid PAN");
  } else if (!isValidEmail(userId.value) || !isValidClientID(userId.value)) {
    store.commit("auth/setErrorMessage", "Invalid Email / Client ID");
  }
};

// const date = new Date();
// const maxDate = ref(date.toISOString().slice(0, 10));
// const popover = ref({
//   visibility: "click",
//   placement: "right",
// });
// const dob = ref("");
const errorMsg = defineAsyncComponent(() => import("./errorMsg.vue"));
const handleInput = (value: any) => {
  value == "userId"
    ? (userId.value = userId.value.toUpperCase())
    : (panNumber.value = panNumber.value.toUpperCase());
  resetError();
};

onMounted(() => {
  nextTick(() => {
    if (user.value) {
      user.value.focus();
    }
  });
});
const backToLogin = () => {
  store.commit("auth/setErrorMessage", "");
  store.commit("setLoginStage", "mobile");
};
onUnmounted(() => {
  resetError();
});

const loader = computed(() => store.state.auth.loader);
</script>
