<template>
  <div class="suits">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <h1 class="hero-title">正装租赁</h1>
        <p class="hero-subtitle">选择适合您的高品质正装</p>
      </div>
    </section>

    <!-- Suits Section -->
    <section class="suits-content">
      <div class="container">
        <div class="content-wrapper">
          <!-- Sidebar -->
          <div class="sidebar">
            <div class="sidebar-card">
              <h3 class="sidebar-title">ClothLoop</h3>
              <ul class="sidebar-list">
                <li class="sidebar-item">
                  <a href="#" class="sidebar-link">
                    <span>西装外套</span>
                    <span class="arrow">→</span>
                  </a>
                </li>
                <li class="sidebar-item">
                  <a href="#" class="sidebar-link">
                    <span>商务衬衫</span>
                    <span class="arrow">→</span>
                  </a>
                </li>
                <li class="sidebar-item">
                  <a href="#" class="sidebar-link">
                    <span>经典西裤</span>
                    <span class="arrow">→</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <!-- Main Content -->
          <div class="main-content">
            <!-- Featured Suits -->
            <div class="featured-suits">
              <div class="suit-main">
                <img src="@/assets/images/suit-2.png" alt="西装套装" class="main-suit-image">
                <img src="@/assets/images/suit-3.png" alt="西装套装" class="main-suit-image">
                <!-- <div class="placeholder-image main-suit-image">西装套装图片 1</div> -->
                <!-- <div class="placeholder-image main-suit-image">西装套装图片 2</div> -->
              </div>
              
              <!-- Product Cards -->
              <div class="product-cards">
                <div class="product-card" v-for="product in products" :key="product.id">
                  <div class="product-info">
                    <button class="book-button" @click="bookProduct(product)">立即预约</button>
                  </div>
                  <div class="product-image">
                    <img :src="product.image" :alt="product.name" class="product-image-img">
                    <!-- <div class="placeholder-image product-image-img">{{ product.name }}</div> -->
                  </div>
                  <div class="product-price">
                    <span class="price">{{ product.price }}</span>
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
export default {
  name: 'SuitsView',
  data() {
    return {
      products: [
        {
          id: 1,
          name: '经典西裤',
          image: require('@/assets/images/pants-1.png'),
          price: '¥15/天'
        },
        {
          id: 2,
          name: '修身西裤',
          image: require('@/assets/images/pants-2.png'),
          price: '¥15/天'
        }
      ]
    }
  },
  methods: {
    bookProduct(product) {
      alert(`已预约 ${product.name}，价格：${product.price}`)
    }
  }
}
</script>

<style scoped>
/* Suits样式将在global.scss中定义 */
</style>