<script setup lang="ts">
import { routesItem } from '@/router';

</script>

<template>
    
    <div class="header main-menu">
        <div id="row">
            <button type="button" class="btn btn-key-q btn-key">
                Q
            </button>
            <nav class="nav-item-wrapper">
                <RouterLink
                v-for="item in routesItem"
                :to="item.path"
                :key="item.path"
                class="nav-item">{{ item.label }}</RouterLink>
            </nav>
            <button type="button" class="btn btn-key-e btn-key">
                E
            </button>
        </div>
    </div>

</template>

<style scoped lang="css">
.header.main-menu {
    position: sticky;
    top: 79px;
    left: 0;
    width: 100%;
    max-width: 986px;
    margin: 0 auto;
    z-index: 999;
}
#row {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 24px;
}
.nav-item-wrapper {
    display: flex;
    justify-self: center;
    gap: 24px;
}
.nav-item {
    color: #bdbdbd;
    font-weight: 400;
    line-height: 100%;
    text-decoration: none;
    font-size: 16px;
    transition: color 0.3s cubic-bezier(0.455, 0.03, 0.515, 0.955);
}
.nav-item:hover {
    color: #fff;
}
.btn-key {
    background-color: #fff;
    border-radius: 5.59px;
    width: 40px;
    min-height: 40px;
    color: #333;
    font-weight: 500;
    line-height: 100%;
    font-size: 20px;
    border-bottom: 6px solid #BDBDBD;
    box-shadow: 0 12px 4px -3px rgba(255, 255, 255, .1);
}
.btn-key-q {
    justify-self: start;
}
.btn-key-e {
    justify-self: end;
}
</style>