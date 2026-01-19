<template>
  <div class="records">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <h1 class="hero-title">租赁记录</h1>
        <p class="hero-subtitle">查看您的所有租赁订单详情</p>
      </div>
    </section>

    <!-- Records Section -->
    <section class="records-content">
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
            <!-- Product Image -->
            <div class="product-image">
              <img src="@/assets/images/suit-1.png" alt="西装" class="suit-image">
              <!-- <div class="placeholder-image">西装图片</div> -->
            </div>

            <!-- Records Table -->
            <div class="records-table-container">
              <table class="records-table">
                <thead>
                  <tr>
                    <th>单号</th>
                    <th>订单状态</th>
                    <th>订单金额</th>
                    <th>租赁时间</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="record in records" :key="record.id">
                    <td>{{ record.orderId }}</td>
                    <td>{{ record.status }}</td>
                    <td>{{ record.amount }}</td>
                    <td>{{ record.rentalDate }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'RecordsView',
  data() {
    return {
      records: [
        {
          id: 1,
          orderId: 'ClothLoop0518',
          status: '完成',
          amount: '¥30',
          rentalDate: '2026.01.05'
        },
        {
          id: 2,
          orderId: 'ClothLoop0202',
          status: '完成',
          amount: '¥45',
          rentalDate: '2026.01.02'
        },
        {
          id: 3,
          orderId: 'ClothLoop3106',
          status: '完成',
          amount: '¥45',
          rentalDate: '2025.12.31'
        },
        {
          id: 4,
          orderId: 'ClothLoop2501',
          status: '完成',
          amount: '¥30',
          rentalDate: '2025.12.25'
        }
      ]
    }
  }
}
</script>

<style scoped>
/* Records样式将在global.scss中定义 */
</style>