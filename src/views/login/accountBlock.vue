<template>
  <form name="accountblock" id="accountblock" class="border-[##CFC4F6]">
      <!-- <div>
        <p class="text-center text-[20px] font-semibold leading-8">Hello</p>
        <p class="text-center text-[20px] font-semibold leading-8"></p>
      </div>
      <div>
        <p class="text-[14px] text-center leading-[19px] py-2 font-semibold">
          {{ clientCode }}
        </p>
      </div> -->
      <div>
        <img
          src="../../assets/userBlock.svg"
          class="mx-auto py-6"
          alt="user_block"
        />
      </div>
      <div class="">
        <p class="text-center text-[20px] font-semibold leading-8 text-[#4F4867]">
          Your account has been
        </p>
        <p class="text-center text-[20px] font-semibold leading-8 text-[#4F4867]">blocked</p>
      </div>
      <div class="text-center text-[#726B89] mt-4 mb-2">
        Unblock using OTP verification
      </div>
      <div class="py-6 flex flex-col items-center justify-center">
        <button @click="accunBlock()" class="loginBtn" id="user_btn">
          Unblock Account
        </button>
      </div>
      <div class="flex justify-center">
        <a
          @click="goToLogin()"
          class="text-[#633EE3] text-[16px] leading-6 font-semibold no-underline text-center cursor-pointer"
          >Switch Account</a
        >
      </div>
  </form>
</template>

<script setup lang="ts">
// import { ref, onMounted, nextTick, defineAsyncComponent } from 'vue';
// import { computed } from "vue";
import { useStore } from "vuex";

const store = useStore();
// const clientCode = computed(() => store.state.auth.clientCode);
const accunBlock = () => {
  store.commit("setLoginStage", "ublockAccount");
};
const goToLogin = () => {
  store.dispatch("errorHandle/resetLocal");
  store.commit("setLoginStage", "mobile");
  store.commit("auth/setClientCode", "");
};
</script>
