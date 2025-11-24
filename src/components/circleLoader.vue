<template>
    <div class="loader" :class="classStr"></div>
</template>

<script setup lang="ts">
    defineProps({
        classStr: {
            type: String
        }
    })
</script>

<style>
.loader {
    animation: spin 500ms linear infinite;
    @apply inline-block size-5 border-t-2 border-t-active rounded-full
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}
</style>