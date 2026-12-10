
<template>

    <div class="inventory-main">
        <p :style="{
            fontWeight: '600',
            fontSize: '18px',
            color: '#f5f5f5',
            textTransform: 'uppercase',
            pointerEvents: 'none',
            userSelect: 'none',
            letterSpacing: '0px',
            marginBottom: '2px'
        }">Inventory</p>
        <InventorySlot type="inventory" :columns="6" :rows="4" />
    </div>

</template>

<script setup lang="ts">
import InventorySlot from './InventorySlot.vue';

</script>

<style scoped lang="css">

.inventory-main {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    flex-direction: column;
}
</style>