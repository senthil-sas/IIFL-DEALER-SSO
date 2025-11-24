<template>
  <form @submit.prevent="validateDetails" name="unblock" id="unblock">
    <div class="login_head text-center font-semibold flex gap-10 items-center">
      <a href="javascript:void(0)" @click="backToLogin()" class="cursor-pointer">
        <icons :name="'leftArrow'" />
      </a>
      <div class="">Unblock Account</div>
    </div>
    <div class="login_subHead text-sm leading-5 text-center pt-2">
      <!-- Enter below details to verify your account -->
      Verify the details to unblock your account
    </div>
    <div class="pt-6 flex flex-col items-center justify-center">
      <div class="">
        <label for="user" class="login_label flex">Client ID</label>
        <input type="text" ref="user" name="user" id="user" @input="handleUserInput" v-model="userId" maxlength="10"
          class="inputBox login_input_border mt-[10px]" max="50" autocomplete="off" v-alphaNumeric-only/>
        <div class="pt-1 pl-1 login_error_height">
          <!-- <errorMsg v-if="userId == 'error'" :message="clientErrorMessage" /> -->
        </div>
      </div>
      <div class="mt-2">
        <label for="pan" class="login_label flex">PAN Number</label>
        <input type="text" ref="pan" name="pan" id="pan" @input="handlePanInput" v-model="panNumber" maxlength="10"
          class="inputBox login_input_border mt-[10px]" max="50" autocomplete="off" v-alphaNumeric-only/>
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
<div class="pt-1 pl-1 login_error_height">
  <errorMsg v-if="errorMessage" :message="errorMessage" />
</div>
</div> -->
      <div class="pt-4 flex items-end">
        <button :disabled="!userId || !panNumber || loader" :class="!userId || !panNumber || loader
            ? 'cursor-not-allowed'
            : 'cursor-pointer'
          " type="submit" class="loginBtn" id="user_btn">
          <span v-if="!loader">Get OTP</span>

          <icons v-else name="loader" :color="'white'" />
        </button>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, defineAsyncComponent, computed } from "vue";
import { useStore } from "vuex";
const store = useStore();
import { useLogin } from "../../composables/useLogin";
const { resetError } = useLogin();
const user = ref<HTMLInputElement | null>(null);
const userId = ref("");
// const clientErrorMessage = ref("Please enter correct Mobile No./Client ID");
// const panErrorMessage = ref("Invalid PAN Number");
const panNumber = ref("");

const errorMsg = defineAsyncComponent(() => import("./errorMsg.vue"));

const osType = computed(() => store.getters["auth/getOsType"])
const validateDetails = async () => {
  if (userId.value && panNumber.value) {
    let json = {
      userId: userId.value,
      pan: panNumber.value,
      // dob: formatDate(dob.value),
      osName: osType.value,
      deviceId: store.state.auth.deviceId,
      appName: store.state.auth.appName,
    };
    await store.dispatch("auth/unblockAccount", json).finally(() => {
      userId.value = panNumber.value = "";
    });
  }
};

const loader = computed(() => store.state.auth.loader);
const errorMessage = computed(() => store.getters["auth/getErrorMessage"]);
const handleUserInput = (event:any) => {
  const cursorPosition = event.target.selectionStart;
  userId.value = userId.value.toUpperCase();
  nextTick(() => {
    event.target.setSelectionRange(cursorPosition, cursorPosition);
  });

  resetError();
};
const handlePanInput = (event:any) => {
  const cursorPosition = event.target.selectionStart;
  panNumber.value = panNumber.value.toUpperCase();
  nextTick(() => {
    event.target.setSelectionRange(cursorPosition, cursorPosition);
  });
  resetError();
};
onMounted(() => {
  nextTick(() => {
    if (user.value) {
      user.value.focus();
    }
  });
  resetError();
});
// const date = new Date();
// const maxDate = ref(date.toISOString().slice(0, 10));
// const popover = ref({
//   visibility: "click",
//   placement: "right",
// });
// const dob = ref("");
// const vtdDateValidation = () => {
//   resetError();
// };

const backToLogin = () => {
  store.commit("auth/setErrorMessage", "");
  store.commit("setLoginStage", "mobile");
};
</script>
