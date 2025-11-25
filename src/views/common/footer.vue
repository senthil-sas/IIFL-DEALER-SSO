<template>
    <div class="text-[11px] bottom-0 sticky z-10 py-4 bg-white text-[#919191] leading-5 text-center font-semibold" style="box-shadow: 8px 0px 12px 0px #E2E2E2CC">
        Copyright © {{ currentYear }} <a class="hyperLink underline" href="https://www.iiflcapital.com/" target="_blank"> IIFL Capital Services Limited</a> All rights Reserved. <span class="font-normal">IIFL Capital Markets Web  |  Version 2.0</span><br> 
        <span class="font-normal"> SEBI REGN NO.: Broking - INZ000164132  (NSE: 10975 BSE: 179 MCX: 55995 NCDEX: 01249) | Research Analyst: INH000000248 | Investment Adviser: INA000000623 | AMFI REGN NO.: ARN- 47791, PFRDA Reg. No - POP 20092018 </span><br>
        <span class="font-bold">*Disclaimer</span><span class="font-medium"> - Investments in securities market are subject to market risks, read all the related documents carefully before investing. The securities are quoted as an example and not as a recommendation.</span>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
const currentYear = ref(new Date().getFullYear())
</script>