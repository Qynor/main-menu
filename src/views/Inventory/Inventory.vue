<script setup lang="ts">
import InventoryLeft from './InventoryLeft.vue';
import InventoryMain from './InventoryMain.vue';
import InventoryRight from './InventoryRight.vue';
</script>

<template>
    <div class="container">
        <div id="row">
            <InventoryLeft />
            <InventoryMain />
            <InventoryRight />
        </div>
    </div>
</template>

<style scoped lang="css">

#row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr) minmax(0, 1fr);
}

</style>