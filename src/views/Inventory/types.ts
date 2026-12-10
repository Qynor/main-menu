export interface Item {
    id: number;
    name: string;
    icon: string;
    amount: number;
    weight?: number;
    description?: string;
    type?: string;
}

export type InventoryType = 'equipment' | 'inventory' | 'trade' | 'backpack'

export const EquipmentTypes = [
    'hat', 'glasses', 'helmet', 'shirt',
    'accessory', 'pants', 'tie', 'shoes',
    'watch'
] as const;

export interface InventoryProps {
    type: InventoryType;
    items?: Item[];
    columns?: number;
    rows?: number;
}