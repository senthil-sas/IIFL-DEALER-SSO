<template>
  <div :app-buildtime="buildtime"></div>
  <RouterView />
  
</template>

<script setup lang="ts">
import { useStore } from "vuex";
import { buildtime } from "../package.json";
import { onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";

onMounted(() => {
  (window as any).addEventListener('resize', handleResize)
  handleResize()
});

onUnmounted(() => {
  (window as any).removeEventListener('resize', handleResize)
})

const store = useStore()
const route = useRoute()
const router = useRouter()

const handleResize = () => {
  const width = window.innerWidth
  const height = window.innerHeight
  store.commit('setWindowSize', { height, width })
  // if route in watchlist
  if (width > 900 && route.path == '/watchlist') {
    router.push('/dashboard')
  }
  store.commit("common/setIsMobileMenu", false)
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
