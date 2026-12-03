<template>
 <div class="main-menu-header">
     <div class="main-menu-wrapper">
         <div class="main-menu-content">
             <button type="button" class="btn btn-header-key">Q</button>
             <nav class="nav-item-wrapper">
                 <RouterLink
                 v-for="route in routesItem"
                 :key="route.path"
                 :to="route.path"
                 class="nav-item">
                     {{ route.label }}
                 </RouterLink >
             </nav>
             <button type="button" class="btn btn-header-key">E</button>
         </div>
     </div>
 </div>
</template>

<script setup lang="ts">
import { routesItem } from '@/router';
import { RouterLink } from 'vue-router';
</script>

<style scoped lang="css">
.main-menu-header {
    margin-top: 80px;
    width: 100%;
}
.main-menu-wrapper {
    max-width: 1120px;
    margin: 0 auto;
}
.main-menu-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.btn.btn-header-key {
    background-color: #fff;
    border-radius: 6px;
    width: 40px;
    min-height: 50px;
    font-weight: 600;
    font-size: 20px;
    border-bottom: 4px solid #BDBDBD;
    box-shadow: 0 8px 10px -3px rgba(255, 255, 255, .2);
    color: #222;
}
.nav-item-wrapper {
    display: inline-flex;
    gap: 2.5rem;
}
.nav-item-wrapper a {
    color: #bdbdbd;
    font-weight: 500;
    line-height: 1;
    text-decoration: none;
    font-size: 16px;
    transition: color 0.3s ease;
}
.nav-item-wrapper a:hover {
    color: #f5f5f5;
}
.nav-item-wrapper .router-link-active {
    color: #f5f5f5;
}
</style>
