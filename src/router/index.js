import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RecordsView from '../views/RecordsView.vue'
import SuitsView from '../views/SuitsView.vue'
import ProfileView from '../views/ProfileView.vue'
import LoginView from '../views/LoginView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: '首页 - ClothLoop服装租赁平台'
    }
  },
  {
    path: '/suits',
    name: 'suits',
    component: SuitsView,
    meta: {
      title: '正装租赁 - ClothLoop服装租赁平台'
    }
  },
  {
    path: '/records',
    name: 'records',
    component: RecordsView,
    meta: {
      title: '租赁记录 - ClothLoop服装租赁平台'
    }
  },
  {
    path: '/profile',
    name: 'profile',
    component: ProfileView,
    meta: {
      title: '个人中心 - ClothLoop服装租赁平台'
    }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: {
      title: '登录 - ClothLoop服装租赁平台'
    }
  },
  // 404路由
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

// 动态设置页面标题
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})

export default router