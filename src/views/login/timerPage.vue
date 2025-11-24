<template>
  <div>
    <div>
      <div class="login-noti-card relative flex flex-col justify-center items-center">
        <div class="">
          <!-- <img class="z-0 absolute h-auto " src="../../assets/circle.svg" alt=""> -->
          <img class="" src="../../assets/success_tick.svg" alt="" />
        </div>
        <div class="py-8 px-4">
          <p class="text-center text-[20px] font-semibold leading-8">Maximum attempts exceeded. Please wait</p>
          <p class="text-center text-[20px] font-semibold leading-8">
            for
            <span class="text-red-500">{{ timerVal }}</span>
            minutes before trying to login again.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useStore } from "vuex";
const store = useStore();
const timerVal = computed(() => store.getters["auth/getTimerValue"]);
const resendTime = 900;

onMounted(() => {
  let time: any = localStorage.getItem("pageTimer") || resendTime;

  store.dispatch("auth/callTimer", time);
});
</script>
