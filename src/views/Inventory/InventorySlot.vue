<template>
    <div 
    class="slots-wrapper"
    :style="{
        gridTemplateColumns: `repeat(${columns}, 1fr)`
    }">

    <div
    v-for="slot in slots"
    :key="slot.i"
    class="item-slot"
    v-if="!isEquipment">

    </div>

    <div
    v-for="slot in equipmentSlots"
    :key="slot.item?.id"
    class="item-slot"
    :class="slot.type"
    :items="slot.item"
    v-if="isEquipment">

    </div>

    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { EquipmentTypes, type InventoryProps } from './types';

const props = withDefaults(defineProps<InventoryProps>(), {
    columns: 4,
    rows: 4,
})

const slots = computed(() => {
    const t = props.columns * props.rows

    return Array.from({
        length: t
    }, (_, i) => ({
        i, item: props.items?.[i] ?? null,
    }))
})

const isEquipment = computed(() => props.type === 'equipment')
const equipmentSlots = computed(() => {
    return EquipmentTypes.map((type) => ({
        type, item: props.items?.find(item => item.type === 'type') ?? null
    }))
})

</script>

<style scoped lang="css">
.slots-wrapper {
    display: grid;
    max-width: fit-content;
    gap: 8px;
}
.item-slot {
    width: 78px;
    height: 78px;
    background: rgba(120, 130, 150, 0.35);
    border-radius: 10px;
}
</style>