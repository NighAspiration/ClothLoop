<template>
  <div class="login">
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <div class="logo">
            <span class="logo-icon">V</span>
            <span class="logo-text">服装租赁平台</span>
          </div>
          <h2 class="login-title">登录</h2>
          <p class="login-subtitle">欢迎回到ClothLoop，轻松租赁高品质正装</p>
        </div>
        
        <form class="login-form" @submit.prevent="handleLogin">
          <div class="form-group">
            <label for="phone" class="form-label">手机号</label>
            <input 
              type="tel" 
              id="phone" 
              class="form-input" 
              v-model="loginForm.phone" 
              placeholder="请输入手机号" 
              :class="{ 'is-invalid': errors.phone }"
            >
            <div class="invalid-feedback" v-if="errors.phone">{{ errors.phone }}</div>
          </div>
          
          <div class="form-group">
            <div class="password-header">
              <label for="password" class="form-label">密码</label>
              <a href="#" class="forgot-password">忘记密码？</a>
            </div>
            <div class="password-input-container">
              <input 
                :type="showPassword ? 'text' : 'password'" 
                id="password" 
                class="form-input" 
                v-model="loginForm.password" 
                placeholder="请输入密码" 
                :class="{ 'is-invalid': errors.password }"
              >
              <button 
                type="button" 
                class="toggle-password" 
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? '👁️' : '👁️‍🗨️' }}
              </button>
            </div>
            <div class="invalid-feedback" v-if="errors.password">{{ errors.password }}</div>
          </div>
          
          <div class="form-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="loginForm.rememberMe">
              <span class="checkbox-text">记住我</span>
            </label>
          </div>
          
          <button type="submit" class="btn btn-primary btn-block" :disabled="isLoading">
            <span v-if="isLoading" class="loading-spinner">⟳</span>
            <span v-else>登录</span>
          </button>
        </form>
        
        <div class="login-footer">
          <p class="register-text">
            还没有账号？<a href="#" class="register-link">立即注册</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/modules/user'
import userService from '../services/userService'
import { commonUtil } from '../utils/commonUtil'

export default {
  name: 'LoginView',
  setup() {
    const router = useRouter()
    const userStore = useUserStore()
    
    const loginForm = reactive({
      phone: '',
      password: '',
      rememberMe: false
    })
    
    const errors = reactive({})
    const showPassword = ref(false)
    const isLoading = ref(false)
    
    // 表单验证
    const validateForm = () => {
      errors.phone = ''
      errors.password = ''
      
      let isValid = true
      
      if (!loginForm.phone.trim()) {
        errors.phone = '请输入手机号'
        isValid = false
      } else if (!commonUtil.validatePhone(loginForm.phone)) {
        errors.phone = '请输入有效的手机号'
        isValid = false
      }
      
      if (!loginForm.password) {
        errors.password = '请输入密码'
        isValid = false
      } else if (loginForm.password.length < 6) {
        errors.password = '密码长度不能少于6位'
        isValid = false
      }
      
      return isValid
    }
    
    // 处理登录
    const handleLogin = async () => {
      if (!validateForm()) {
        return
      }
      
      isLoading.value = true
      
      try {
        const result = await userService.login({
          phone: loginForm.phone,
          password: loginForm.password
        })
        
        // 登录成功，保存用户信息
        userStore.login(result.userInfo, result.token)
        
        // 跳转到首页
        router.push('/')
        
        // 显示登录成功提示
        alert('登录成功，欢迎回来！')
      } catch (error) {
        console.error('登录失败:', error)
        alert('登录失败，请检查手机号和密码是否正确')
      } finally {
        isLoading.value = false
      }
    }
    
    return {
      loginForm,
      errors,
      showPassword,
      isLoading,
      handleLogin
    }
  }
}
</script>

<style scoped>
.login {
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3a8a, #3b82f6);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

.login-container {
  max-width: 500px;
  width: 100%;
}

.login-card {
  background-color: white;
  border-radius: 1rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  padding: 2.5rem;
}

.login-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.login-header .logo {
  margin-bottom: 1.5rem;
}

.login-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1e3a8a;
  margin-bottom: 0.5rem;
}

.login-subtitle {
  color: #6b7280;
  font-size: 1rem;
}

.login-form {
  display: flex;
  flex-direction: column;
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
  font-size: 0.875rem;
}

.form-input {
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input.is-invalid {
  border-color: #ef4444;
}

.invalid-feedback {
  color: #ef4444;
  font-size: 0.75rem;
}

.password-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.forgot-password {
  color: #3b82f6;
  font-size: 0.875rem;
  text-decoration: none;
  transition: color 0.3s ease;
}

.forgot-password:hover {
  color: #2563eb;
  text-decoration: underline;
}

.password-input-container {
  position: relative;
}

.toggle-password {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.25rem;
  color: #6b7280;
  padding: 0;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  color: #374151;
}

.checkbox-label input[type="checkbox"] {
  width: 1rem;
  height: 1rem;
  accent-color: #3b82f6;
}

.btn-block {
  width: 100%;
  padding: 0.875rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.loading-spinner {
  display: inline-block;
  animation: spin 1s linear infinite;
  margin-right: 0.5rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.login-footer {
  text-align: center;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}

.register-text {
  color: #6b7280;
  font-size: 0.875rem;
}

.register-link {
  color: #3b82f6;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.3s ease;
}

.register-link:hover {
  color: #2563eb;
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 480px) {
  .login {
    padding: 1rem;
  }
  
  .login-card {
    padding: 2rem 1.5rem;
  }
  
  .login-title {
    font-size: 1.75rem;
  }
}
</style>