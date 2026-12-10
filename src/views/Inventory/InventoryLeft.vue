
<template>
    
    <div :style="{
        display: 'flex',
        alignItems: 'center'
    }">
        <div class="equipment">
            <InventorySlot type="equipment" :columns="3" :rows="3" />
        </div>
        
    </div>
</template>

<script setup lang="ts">
import InventorySlot from './InventorySlot.vue';

</script>

<style scoped lang="css">

.inventory-left {
    display: flex;
    align-items: center;
}

</style>