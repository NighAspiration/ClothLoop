<template>
  <div class="profile">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <h1 class="hero-title">个人中心</h1>
        <p class="hero-subtitle">管理您的个人信息和账户设置</p>
      </div>
    </section>

    <!-- Profile Content -->
    <section class="profile-content">
      <div class="container">
        <div class="content-wrapper">
          <!-- Sidebar -->
          <div class="sidebar">
            <div class="user-card">
              <div class="avatar-container">
                <div class="avatar" v-if="!userInfo.avatar">
                  {{ userInfo.name.charAt(0) }}
                </div>
                <img v-else :src="userInfo.avatar" alt="用户头像" class="avatar">
              </div>
              <div class="user-info">
                <h3 class="user-name">{{ userInfo.name }}</h3>
                <p class="user-level">{{ userInfo.memberLevel }}</p>
              </div>
              <div class="user-stats">
                <div class="stat-item">
                  <span class="stat-number">{{ userInfo.points }}</span>
                  <span class="stat-label">积分</span>
                </div>
                <div class="stat-item">
                  <span class="stat-number">{{ userInfo.totalRentals }}</span>
                  <span class="stat-label">租赁次数</span>
                </div>
              </div>
            </div>

            <div class="nav-card">
              <ul class="nav-list">
                <li class="nav-item active">
                  <a href="#" class="nav-link">
                    <span class="nav-icon">👤</span>
                    <span class="nav-text">个人信息</span>
                  </a>
                </li>
                <li class="nav-item">
                  <a href="#" class="nav-link">
                    <span class="nav-icon">📋</span>
                    <span class="nav-text">我的订单</span>
                  </a>
                </li>
                <li class="nav-item">
                  <a href="#" class="nav-link">
                    <span class="nav-icon">🎁</span>
                    <span class="nav-text">我的积分</span>
                  </a>
                </li>
                <li class="nav-item">
                  <a href="#" class="nav-link">
                    <span class="nav-icon">⚙️</span>
                    <span class="nav-text">账户设置</span>
                  </a>
                </li>
                <li class="nav-item">
                  <a href="#" class="nav-link">
                    <span class="nav-icon">❓</span>
                    <span class="nav-text">帮助中心</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <!-- Main Content -->
          <div class="main-content">
            <div class="profile-section">
              <h2 class="section-title">个人信息</h2>
              <div class="profile-form">
                <div class="form-group">
                  <label for="name" class="form-label">姓名</label>
                  <input type="text" id="name" class="form-input" v-model="userInfo.name">
                </div>
                <div class="form-group">
                  <label for="phone" class="form-label">手机号</label>
                  <input type="tel" id="phone" class="form-input" v-model="userInfo.phone" :disabled="true">
                </div>
                <div class="form-group">
                  <label for="email" class="form-label">邮箱</label>
                  <input type="email" id="email" class="form-input" v-model="userInfo.email">
                </div>
                <div class="form-group">
                  <label for="gender" class="form-label">性别</label>
                  <select id="gender" class="form-select" v-model="userInfo.gender">
                    <option value="">请选择</option>
                    <option value="男">男</option>
                    <option value="女">女</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="birthdate" class="form-label">出生日期</label>
                  <input type="date" id="birthdate" class="form-input" v-model="userInfo.birthdate">
                </div>
                <div class="form-actions">
                  <button class="btn btn-primary" @click="saveProfile">保存修改</button>
                  <button class="btn btn-secondary" @click="cancelEdit">取消</button>
                </div>
              </div>
            </div>

            <div class="profile-section">
              <h2 class="section-title">近期租赁</h2>
              <div class="recent-rentals">
                <div class="rental-item" v-for="rental in recentRentals" :key="rental.id">
                  <div class="rental-info">
                    <span class="rental-product">{{ rental.productName }}</span>
                    <span class="rental-status">{{ rental.status }}</span>
                  </div>
                  <div class="rental-details">
                    <span class="rental-date">{{ rental.rentalDate }}</span>
                    <span class="rental-amount">{{ rental.amount }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '../store/modules/user'
import userService from '../services/userService'

export default {
  name: 'ProfileView',
  setup() {
    const userStore = useUserStore()
    const userInfo = reactive({
      name: '',
      phone: '',
      email: '',
      gender: '',
      birthdate: '',
      avatar: '',
      memberLevel: '',
      points: 0,
      totalRentals: 0
    })

    const recentRentals = ref([
      {
        id: 1,
        productName: '西装外套',
        status: '完成',
        rentalDate: '2026.01.05',
        amount: '¥30'
      },
      {
        id: 2,
        productName: '商务衬衫',
        status: '完成',
        rentalDate: '2026.01.02',
        amount: '¥45'
      },
      {
        id: 3,
        productName: '经典西裤',
        status: '完成',
        rentalDate: '2025.12.31',
        amount: '¥45'
      }
    ])

    // 加载用户信息
    const loadUserInfo = async () => {
      try {
        const info = await userService.getUserInfo()
        Object.assign(userInfo, info)
      } catch (error) {
        console.error('加载用户信息失败:', error)
      }
    }

    // 保存个人信息
    const saveProfile = async () => {
      try {
        await userService.updateUserInfo(userInfo)
        alert('信息更新成功')
      } catch (error) {
        console.error('更新个人信息失败:', error)
        alert('信息更新失败，请稍后重试')
      }
    }

    // 取消编辑
    const cancelEdit = () => {
      loadUserInfo()
    }

    onMounted(() => {
      loadUserInfo()
    })

    return {
      userInfo,
      recentRentals,
      saveProfile,
      cancelEdit
    }
  }
}
</script>

<style scoped>
.profile-content {
  padding: 4rem 0;
  background-color: #fff;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  align-items: start;
}

/* Sidebar */
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.user-card {
  background-color: #fff;
  padding: 2rem;
  border-radius: 0.75rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.avatar-container {
  margin-bottom: 1.5rem;
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background-color: #3b82f6;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
  font-weight: 700;
  margin: 0 auto;
  object-fit: cover;
}

.user-info {
  margin-bottom: 1.5rem;
}

.user-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e3a8a;
  margin-bottom: 0.5rem;
}

.user-level {
  color: #f59e0b;
  font-weight: 500;
}

.user-stats {
  display: flex;
  justify-content: space-around;
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: #3b82f6;
}

.stat-label {
  display: block;
  color: #6b7280;
  font-size: 0.875rem;
}

.nav-card {
  background-color: #fff;
  padding: 1rem;
  border-radius: 0.75rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.nav-list {
  list-style: none;
}

.nav-item {
  margin-bottom: 0.5rem;
}

.nav-item.active .nav-link {
  background-color: #eff6ff;
  color: #3b82f6;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  color: #374151;
  text-decoration: none;
  border-radius: 0.5rem;
  transition: background-color 0.3s ease;
}

.nav-link:hover {
  background-color: #f3f4f6;
}

.nav-icon {
  font-size: 1.25rem;
}

.nav-text {
  font-weight: 500;
}

/* Main Content */
.profile-section {
  background-color: #fff;
  padding: 2rem;
  border-radius: 0.75rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  margin-bottom: 2rem;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e3a8a;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
}

/* Form Styles */
.profile-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-weight: 500;
  color: #374151;
}

.form-input,
.form-select {
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input:disabled {
  background-color: #f3f4f6;
  cursor: not-allowed;
}

.form-actions {
  grid-column: 1 / -1;
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

/* Recent Rentals */
.recent-rentals {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.rental-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background-color: #f9fafb;
  border-radius: 0.5rem;
  transition: background-color 0.3s ease;
}

.rental-item:hover {
  background-color: #f3f4f6;
}

.rental-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.rental-product {
  font-weight: 600;
  color: #1e3a8a;
}

.rental-status {
  color: #10b981;
  font-weight: 500;
  font-size: 0.875rem;
}

.rental-details {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}

.rental-date {
  color: #6b7280;
  font-size: 0.875rem;
}

.rental-amount {
  font-weight: 700;
  color: #3b82f6;
  font-size: 1.125rem;
}

/* Responsive */
@media (max-width: 768px) {
  .content-wrapper {
    grid-template-columns: 1fr;
  }

  .profile-form {
    grid-template-columns: 1fr;
  }

  .rental-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .rental-details {
    align-items: flex-start;
    width: 100%;
  }
}
</style>