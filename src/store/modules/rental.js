import { defineStore } from 'pinia'

export const useRentalStore = defineStore('rental', {
  state: () => ({
    records: [],
    currentRecord: null,
    isLoading: false,
    error: null
  }),

  getters: {
    allRecords: (state) => state.records,
    completedRecords: (state) => state.records.filter(record => record.status === '完成'),
    pendingRecords: (state) => state.records.filter(record => record.status === '进行中'),
    recordCount: (state) => state.records.length
  },

  actions: {
    // 获取所有租赁记录
    async fetchRecords() {
      this.isLoading = true
      this.error = null
      
      try {
        // 模拟API请求
        await new Promise(resolve => setTimeout(resolve, 500))
        
        this.records = [
          {
            id: 1,
            orderId: 'ClothLoop0518',
            status: '完成',
            amount: '¥30',
            rentalDate: '2026.01.05',
            productName: '西装外套',
            days: 3
          },
          {
            id: 2,
            orderId: 'ClothLoop0202',
            status: '完成',
            amount: '¥45',
            rentalDate: '2026.01.02',
            productName: '商务衬衫',
            days: 2
          },
          {
            id: 3,
            orderId: 'ClothLoop3106',
            status: '完成',
            amount: '¥45',
            rentalDate: '2025.12.31',
            productName: '经典西裤',
            days: 5
          },
          {
            id: 4,
            orderId: 'ClothLoop2501',
            status: '完成',
            amount: '¥30',
            rentalDate: '2025.12.25',
            productName: '西装外套',
            days: 7
          }
        ]
      } catch (err) {
        this.error = '获取租赁记录失败，请稍后重试'
        console.error('获取租赁记录失败:', err)
      } finally {
        this.isLoading = false
      }
    },

    // 根据ID获取单个租赁记录
    getRecordById(id) {
      return this.records.find(record => record.id === id)
    },

    // 添加新的租赁记录
    addRecord(record) {
      const newRecord = {
        id: Date.now(),
        ...record
      }
      this.records.unshift(newRecord)
      return newRecord
    },

    // 更新租赁记录
    updateRecord(id, updates) {
      const index = this.records.findIndex(record => record.id === id)
      if (index !== -1) {
        this.records[index] = { ...this.records[index], ...updates }
        return this.records[index]
      }
      return null
    },

    // 删除租赁记录
    deleteRecord(id) {
      this.records = this.records.filter(record => record.id !== id)
    },

    // 筛选租赁记录
    filterRecords(filter) {
      return this.records.filter(record => {
        let match = true
        
        if (filter.status && record.status !== filter.status) {
          match = false
        }
        
        if (filter.productName && !record.productName.includes(filter.productName)) {
          match = false
        }
        
        return match
      })
    }
  }
})