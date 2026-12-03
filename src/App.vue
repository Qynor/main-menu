<script setup lang="ts">
import Header from './components/shared/header.vue';
import Layout from './layout/layout.vue';

</script>

<template>
 <Layout>
     <Header />
     <RouterView />
 </Layout>
</template>

<style scoped></style>
