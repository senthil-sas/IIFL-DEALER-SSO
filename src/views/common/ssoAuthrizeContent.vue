<template>
    <!-- <div class="loginCard"> -->
        <div class="flex flex-col items-center justify-center">
            <div class="login_head text-center font-semibold">
      <div class="">Authorize {{ ssoAppDetails ? ssoAppDetails.appName : 'IIFL' }} </div>
    </div>
            <div class="text-center text-sm py-3 text-[#726B89]">
                Permission required by the <span class="hyperLink">{{ ssoAppDetails ? ssoAppDetails.appName : 'IIFL' }}</span>
            </div>
            <ul class="list-disc px-6 text-sm text-[#726B89]">
                <li class="pb-2">Access profile and trading limits</li>
                <li class="pb-2">View, place, modify, and cancel orders</li>
                <li class="pb-2">Fetch holdings and positions</li>
                <li class="">Access real-time and historical market data</li>

            </ul>
            <button type="button" class="loginBtn cursor-pointer mt-[20px]" @click="authorize">
                <icons v-if="loader" name="loader" :color="'white'" />
                <span v-else>Authorize</span>
            </button>
        </div>
    <!-- </div> -->
</template>
<script lang="ts" setup>
import { computed } from 'vue'
import { useStore } from "vuex";
const store = useStore();
const ssoAppDetails = computed(() => store.state.auth.ssoAppDetails)
const loader = computed(() => store.state.auth.loader);
const authorize = () => {
    store.dispatch('auth/getAuthorizeApi')
}
</script>