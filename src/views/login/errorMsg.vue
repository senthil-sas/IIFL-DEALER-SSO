<template>
  <div>
    <p class="text-[#EB1414] text-[11px] font-semibold select-none text-left mt-2 max-w-[282px]">
      {{ message }}
    </p>
  </div>
</template>
<script lang="ts" setup>
defineProps({
  message: {
    type: String,
    default: "",
    required: true,
  },
});
</script>
<style>
.fsize8 {
  font-size: 8px;
}
</style>
