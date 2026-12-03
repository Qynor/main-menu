import Inventory from '@/views/Inventory/Inventory.vue';
import Statistics from '@/views/Statistics/Statistics.vue';
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/stats', component: Statistics },
    { path: '/inventory', component: Inventory },
    { path: '/quests', component: Statistics },
    { path: '/rewards', component: Statistics },
    { path: '/help', component: Statistics },
    { path: '/store', component: Statistics },
    { path: '/settings', component: Statistics }
  ],
});

export const routesItem = [
  { label: 'Statistics', path: '/stats' },
  { label: 'Inventory', path: '/inventory' },
  { label: 'Quests', path: '/quests' },
  { label: 'Rewards', path: '/rewards' },
  { label: 'Help', path: '/help' },
  { label: 'Store', path: '/store' },
  { label: 'Settings', path: '/settings' }
];

export default router
