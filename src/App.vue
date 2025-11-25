<template>
  <div :app-buildtime="buildtime"></div>
  <RouterView />
  
</template>

<script setup lang="ts">
import { useStore } from "vuex";
import { buildtime } from "../package.json";
import { onMounted, onUnmounted } from "vue";

onMounted(() => {
  (window as any).addEventListener('resize', handleResize)
  handleResize()
});

onUnmounted(() => {
  (window as any).removeEventListener('resize', handleResize)
})

const store = useStore()

const handleResize = () => {
  const width = window.innerWidth
  const height = window.innerHeight
  store.commit('setWindowSize', { height, width })
}

</script>


<style>
html {
  height: 100% !important;
}
body {
  height: 100% !important;
}
.tippy-box[data-theme~="tooltipCusClass"] {
  @apply max-w-[320px] !text-[10px];
}
</style>
