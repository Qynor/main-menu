import { defineStore } from "pinia";

interface Statistics {
  totalMoney: number;
  bankMoney: number;
}

export const useStatisticsStore = defineStore('statistics', {
  state: () => ({
    data: {
      totalMoney: 0,
      bankMoney: 0
    } as Statistics,
  }),
  actions: {
    setStatistics(data: Statistics) {
      this.data = data
    },
    updateStatistics(data: Partial<Statistics>) {
      Object.assign(this.data, data)
    },
    async getData() {
      try {
        const response = await fetch('/api/statistics');

        if (!response.ok) {
          throw new Error('[STATISTICS] Error retrieving statistics')
        }

        const result: Statistics = await response.json();

        this.setStatistics(result)
      } catch (error) {
        console.log('[STATISTICS] ERROR API: ', error)
      }
    }
  }
})
