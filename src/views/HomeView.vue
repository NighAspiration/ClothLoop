<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <h1 class="hero-title">ClothLoop - 专业服装租赁服务</h1>
        <p class="hero-subtitle">高品质正装，灵活租赁方案，满足您的各种场合需求</p>
        <div class="hero-buttons">
          <router-link to="/suits" class="btn btn-primary">立即预约</router-link>
          <router-link to="/records" class="btn btn-secondary">查看记录</router-link>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="container">
        <div class="features-grid">
          <div class="feature-card">
            <h3 class="feature-title">西装外套</h3>
            <p class="feature-description">精选优质面料，修身版型设计</p>
            <router-link to="/suits" class="feature-link">查看详情 →</router-link>
          </div>
          <div class="feature-card">
            <h3 class="feature-title">商务衬衫</h3>
            <p class="feature-description">多种颜色可选，舒适透气</p>
            <router-link to="/suits" class="feature-link">查看详情 →</router-link>
          </div>
          <div class="feature-card">
            <h3 class="feature-title">经典西裤</h3>
            <p class="feature-description">合体剪裁，穿着舒适</p>
            <router-link to="/suits" class="feature-link">查看详情 →</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
/* Hero和Features样式将在global.scss中定义 */
</style>