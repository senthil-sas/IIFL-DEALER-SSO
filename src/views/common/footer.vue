<template>
    <div class="text-[11px] bottom-0 sticky z-10 py-[22px] bg-white text-[#919191] leading-5 text-center font-semibold" style="box-shadow: 8px 0px 12px 0px #E2E2E2CC">
        Copyright © {{ currentYear }} <a class="hyperLink underline" href="https://www.iiflcapital.com/" target="_blank"> IIFL Capital Limited</a> All rights Reserved. <br> <span class="font-normal"> SEBI REGN NO.:INZ000164132, DEPOSITORY: IN DP NSDL 185 2000, IN DP CDSL 352 2006 | AMFI REGN NO.: ARN-47791, India Infoline Commodities Limited: NCDEX: NCDEX-CO-04-00378 & MCX:10470 </span>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
const currentYear = ref(new Date().getFullYear())
</script>