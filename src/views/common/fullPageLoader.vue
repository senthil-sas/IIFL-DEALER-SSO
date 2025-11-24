<template>
    <div class="h-full w-full grid items-center justify-center">
       <div class="grid gap-5">
        <icons name="header_logo" classStr="max-w-full h-auto" :id="'header_logo'" />
        <div class="flex items-center justify-center">
            <circleLoader :classStr="'!size-8'"/>
        </div>
       </div>
    </div>
</template>