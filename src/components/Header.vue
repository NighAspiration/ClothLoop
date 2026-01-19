<template>
  <header class="header">
    <div class="container">
      <div class="logo">
        <span class="logo-icon">V</span>
        <span class="logo-text">服装租赁平台</span>
      </div>
      <nav class="nav">
        <ul class="nav-list">
          <li class="nav-item" :class="{ active: $route.path === '/' }">
            <router-link to="/">首页</router-link>
          </li>
          <li class="nav-item" :class="{ active: $route.path === '/suits' }">
            <router-link to="/suits">正装租赁</router-link>
          </li>
          <li class="nav-item" :class="{ active: $route.path === '/records' }">
            <router-link to="/records">租赁记录</router-link>
          </li>
          <li class="nav-item" :class="{ active: $route.path === '/profile' }">
            <router-link to="/profile">个人中心</router-link>
          </li>
        </ul>
      </nav>
      <div class="mobile-menu" @click="toggleMobileMenu">
        <span class="menu-icon">☰</span>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      mobileMenuOpen: false
    }
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    }
  }
}
</script>

<style scoped>
/* Header样式将在global.scss中定义 */
</style>