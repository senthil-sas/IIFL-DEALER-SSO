<template>
    <form @submit.prevent="submitHandler()" class="login-noti-card relative flex flex-col justify-center items-center">
        <img src="../../assets/success_tick.svg" alt="tickSvg" />
        <div class="py-4 text-active">
            <p class="text-center text-xl font-semibold">
                Authentication Successful
            </p>
            <p class="text-center text-base font-medium mt-5 text-[#726B89]">
                Please reopen the Partner Portal from the <span class="font-bold">IIFL Markets EXE</span> to proceed
                further.
            </p>
        </div>
        <div class="pt-[20px] flex items-end">
            <button type="submit" class="loginBtn" id="user_btn">
                Close
            </button>
        </div>
    </form>
</template>
<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useStore } from "vuex";
const store = useStore();
const getstageMsg = computed(() => store.getters["getstageMsg"]);
const stage = computed(() => store.getters["getLoginStage"]);
onMounted(() => {
    if (stage.value && stage.value == 'success_msg') {
        setTimeout(() => {
            store.commit("setLoginStage", getstageMsg?.value?.stage);
            store.commit("setstageMsg", null);
        }, 2500);
    }
});

const submitHandler = () => {
    window.location.reload();
};
</script>
