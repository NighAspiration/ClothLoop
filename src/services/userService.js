import api from './api'

// 用户服务
const userService = {
  // 登录
  login(credentials) {
    // 模拟登录API请求
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: 1,
          name: '张三',
          phone: '13800138000',
          email: 'zhangsan@example.com',
          avatar: '',
          memberLevel: '普通会员'
        }
        
        const mockToken = 'mock-jwt-token-' + Date.now()
        
        resolve({
          userInfo: mockUser,
          token: mockToken
        })
      }, 800)
    })
    
    // 实际API调用
    // return api.post('/auth/login', credentials)
  },

  // 注册
  register(userData) {
    // 模拟注册API请求
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: '注册成功'
        })
      }, 1000)
    })
    
    // 实际API调用
    // return api.post('/auth/register', userData)
  },

  // 获取用户信息
  getUserInfo() {
    // 模拟获取用户信息API请求
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: 1,
          name: '张三',
          phone: '13800138000',
          email: 'zhangsan@example.com',
          avatar: '',
          memberLevel: '普通会员',
          points: 120,
          totalRentals: 5,
          registrationDate: '2025-10-15'
        })
      }, 500)
    })
    
    // 实际API调用
    // return api.get('/user/info')
  },

  // 更新用户信息
  updateUserInfo(userData) {
    // 模拟更新用户信息API请求
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: '信息更新成功',
          userInfo: {
            id: 1,
            ...userData,
            memberLevel: '普通会员',
            points: 120,
            totalRentals: 5,
            registrationDate: '2025-10-15'
          }
        })
      }, 800)
    })
    
    // 实际API调用
    // return api.put('/user/info', userData)
  },

  // 退出登录
  logout() {
    // 模拟退出登录API请求
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: '退出成功'
        })
      }, 500)
    })
    
    // 实际API调用
    // return api.post('/auth/logout')
  }
}

export default userService