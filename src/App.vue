<script setup lang="ts">
import Header from './components/shared/header.vue';

</script>

<template>
    <Header />
    <div class="page-content">
        <RouterView />
    </div>
</template>

<style scoped>
.page-content {
    padding-top: 150px;
}
</style>
