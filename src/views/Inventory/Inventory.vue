<script setup lang="ts">
import Equipment from './Equipment.vue';

</script>

<template>
 <div class="inventory">
     <div class="row">
         <Equipment />
     </div>
 </div>
</template>

<style scoped lang="css">
.inventory > .row {
    display: grid;
    grid-template-columns: minmax(196px, 1fr) minmax(400px, 2fr) minmax(250px, 1fr);
    gap: 24px;
}
</style>
