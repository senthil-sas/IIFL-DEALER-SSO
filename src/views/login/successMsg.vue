<template>
    <div class="login-noti-card relative flex flex-col justify-center items-center">
        <div class="">
          <!-- <img class="z-0 absolute h-auto " src="../../assets/circle.svg" alt=""> -->
          <img v-if="stage && stage == 'success_msg'"
            class=""
            src="../../assets/success_tick.svg"
            alt=""
          />
          <img v-else
            class=""
            src="../../assets/cross_symbol.svg"
            alt=""
          />
        </div>
        <div class="py-8 px-4 text-[#4F4867]">
          <p class="text-center text-[20px] font-semibold leading-8">
            {{ getstageMsg?.msg?.split(",")?.[0] }}
          </p>
          <p class="text-center text-[20px] font-semibold leading-8">
            {{ getstageMsg?.msg?.split(",")?.[1] }}
          </p>
        </div>
    </div>
</template>
<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useStore } from "vuex";
const store = useStore();
const getstageMsg = computed(() => store.getters["getstageMsg"]);
const stage = computed(() => store.getters["getLoginStage"]);
onMounted(() => {
  if(stage.value && stage.value == 'success_msg'){
    setTimeout(() => {
    store.commit("setLoginStage", getstageMsg?.value?.stage);
    store.commit("setstageMsg", null);
  }, 2500);
  }
  
});
</script>
