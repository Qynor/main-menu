<template>
    <div id="header" class="main-menu">
        <div class="wrapper">
            <div id="logo"></div>
            <nav>
                <RouterLink v-for="item in RouteItem" :to="item.path" :key="item.path" class="nav-item">{{ item.label }}
                </RouterLink>
            </nav>
            <div class="menu-close">
                <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Close menu">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">

import { RouteItem } from '@/router';

</script>

<style scoped lang="css">
#header.main-menu {
    position: sticky;
    top: 80px;
    left: 0;
    width: 100%;
    max-width: 986px;
    margin: 0 auto;
    z-index: 999;
}

#header.main-menu > .wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

nav > .nav-item {
    color: #bdbdbd;
    font-weight: 400;
    font-size: 16px;
    line-height: 100%;
    text-decoration: none;
    transition: color 0.3s cubic-bezier(0.455, 0.03, 0.515, 0.955);
    margin-inline: 1em;
}

.nav-item:hover,
.nav-item.router-link-active {
    color: #f5f5f5;
}

.menu-close svg {
    fill: currentColor;
    width: 35px;
    height: 35px;
    transition: opacity 0.3s cubic-bezier(0.455, 0.03, 0.515, 0.955); 
    cursor: pointer;
}
.menu-close svg:hover {
    opacity: .4;
}
</style>