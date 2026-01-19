import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    token: localStorage.getItem('token') || '',
    isLoggedIn: !!localStorage.getItem('token')
  }),

  getters: {
    currentUser: (state) => state.userInfo,
    hasToken: (state) => !!state.token,
    isAuthenticated: (state) => state.isLoggedIn
  },

  actions: {
    // 登录
    login(userInfo, token) {
      this.userInfo = userInfo
      this.token = token
      this.isLoggedIn = true
      
      // 保存到本地存储
      localStorage.setItem('token', token)
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
    },

    // 登出
    logout() {
      this.userInfo = null
      this.token = ''
      this.isLoggedIn = false
      
      // 清除本地存储
      localStorage.removeItem('token')
      localStorage.removeItem('userInfo')
    },

    // 更新用户信息
    updateUserInfo(newInfo) {
      this.userInfo = { ...this.userInfo, ...newInfo }
      localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
    },

    // 从本地存储恢复用户信息
    restoreUserInfo() {
      const savedUserInfo = localStorage.getItem('userInfo')
      if (savedUserInfo) {
        this.userInfo = JSON.parse(savedUserInfo)
      }
    }
  }
})