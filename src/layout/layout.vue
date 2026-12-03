<template>
 <div class="layout">
     <slot></slot>
 </div>
</template>

<style scoped lang="css">
.layout {
    background: linear-gradient(0deg, rgba(35, 42, 67, 0.9) 0%, rgba(8, 13, 30, 0.9) 100%);
    min-height: 100dvh;
    overflow: hidden;
}
</style>
