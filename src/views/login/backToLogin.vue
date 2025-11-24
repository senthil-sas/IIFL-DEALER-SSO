<template>
  <div class="login_label mt-6 justify-center flex">
    <p
      class="cursor-pointer text-base hyperLink font-semibold select-none"
      @click="goToLogin()"
    >
      Switch Account
    </p>
  </div>
</template>
<script setup lang="ts">
import { useStore } from "vuex";
const store = useStore();
const goToLogin = () => {
  store.dispatch("errorHandle/resetLocal");
  store.commit("setLoginStage", "mobile");
};
</script>
