// 通用工具函数
export const commonUtil = {
  // 格式化价格
  formatPrice(price, currency = '¥') {
    if (typeof price === 'number') {
      return `${currency}${price.toFixed(2)}`
    }
    return price
  },

  // 格式化大数字（例如：10000 → 1万）
  formatLargeNumber(num) {
    if (num >= 10000) {
      return `${(num / 10000).toFixed(1)}万`
    }
    return num.toString()
  },

  // 截断字符串
  truncateString(str, maxLength = 20, suffix = '...') {
    if (str.length <= maxLength) {
      return str
    }
    return str.substring(0, maxLength) + suffix
  },

  // 生成唯一ID
  generateId(prefix = '') {
    return `${prefix}${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
  },

  // 深拷贝对象
  deepClone(obj) {
    return JSON.parse(JSON.stringify(obj))
  },

  // 防抖函数
  debounce(func, wait = 300) {
    let timeout
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  },

  // 节流函数
  throttle(func, limit = 300) {
    let inThrottle
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args)
        inThrottle = true
        setTimeout(() => inThrottle = false, limit)
      }
    }
  },

  // 验证邮箱格式
  validateEmail(email) {
    const re = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    return re.test(email)
  },

  // 验证手机号格式（中国）
  validatePhone(phone) {
    const re = /^1[3-9]\d{9}$/
    return re.test(phone)
  },

  // 验证身份证号格式（中国）
  validateIdCard(idCard) {
    const re = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
    return re.test(idCard)
  },

  // 获取URL参数
  getUrlParam(name) {
    const url = new URL(window.location.href)
    return url.searchParams.get(name)
  },

  // 设置URL参数
  setUrlParam(name, value) {
    const url = new URL(window.location.href)
    url.searchParams.set(name, value)
    window.history.pushState({}, '', url)
  },

  // 删除URL参数
  removeUrlParam(name) {
    const url = new URL(window.location.href)
    url.searchParams.delete(name)
    window.history.pushState({}, '', url)
  },

  // 滚动到顶部
  scrollToTop(smooth = true) {
    window.scrollTo({
      top: 0,
      behavior: smooth ? 'smooth' : 'auto'
    })
  },

  // 滚动到元素
  scrollToElement(elementId, offset = 0, smooth = true) {
    const element = document.getElementById(elementId)
    if (element) {
      const yOffset = offset
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      
      window.scrollTo({
        top: y,
        behavior: smooth ? 'smooth' : 'auto'
      })
    }
  },

  // 复制文本到剪贴板
  copyToClipboard(text) {
    if (navigator.clipboard) {
      return navigator.clipboard.writeText(text)
    } else {
      // 兼容旧浏览器
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      
      return new Promise((resolve, reject) => {
        const successful = document.execCommand('copy')
        textArea.remove()
        
        if (successful) {
          resolve()
        } else {
          reject(new Error('复制失败'))
        }
      })
    }
  }
}