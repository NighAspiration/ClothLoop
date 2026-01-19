import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'

// 设置中文 locale
dayjs.locale('zh-cn')

// 日期工具函数
export const dateUtil = {
  // 格式化日期
  format(date, formatStr = 'YYYY-MM-DD') {
    return dayjs(date).format(formatStr)
  },

  // 格式化日期时间
  formatDateTime(date, formatStr = 'YYYY-MM-DD HH:mm:ss') {
    return dayjs(date).format(formatStr)
  },

  // 格式化相对时间（例如：3天前）
  formatRelativeTime(date) {
    return dayjs(date).fromNow()
  },

  // 获取当前日期
  getCurrentDate(formatStr = 'YYYY-MM-DD') {
    return dayjs().format(formatStr)
  },

  // 获取当前时间
  getCurrentTime(formatStr = 'HH:mm:ss') {
    return dayjs().format(formatStr)
  },

  // 获取当前日期时间
  getCurrentDateTime(formatStr = 'YYYY-MM-DD HH:mm:ss') {
    return dayjs().format(formatStr)
  },

  // 计算两个日期之间的天数差
  diffDays(date1, date2) {
    return dayjs(date1).diff(dayjs(date2), 'day')
  },

  // 计算两个日期之间的小时差
  diffHours(date1, date2) {
    return dayjs(date1).diff(dayjs(date2), 'hour')
  },

  // 增加天数
  addDays(date, days) {
    return dayjs(date).add(days, 'day').format('YYYY-MM-DD')
  },

  // 增加小时
  addHours(date, hours) {
    return dayjs(date).add(hours, 'hour').format('YYYY-MM-DD HH:mm:ss')
  },

  // 判断日期是否在指定范围内
  isDateBetween(date, startDate, endDate) {
    return dayjs(date).isAfter(dayjs(startDate)) && dayjs(date).isBefore(dayjs(endDate))
  },

  // 判断是否为今天
  isToday(date) {
    return dayjs(date).isSame(dayjs(), 'day')
  },

  // 判断是否为昨天
  isYesterday(date) {
    return dayjs(date).isSame(dayjs().subtract(1, 'day'), 'day')
  },

  // 判断是否为明天
  isTomorrow(date) {
    return dayjs(date).isSame(dayjs().add(1, 'day'), 'day')
  }
}