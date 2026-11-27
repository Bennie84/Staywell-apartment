export const money = (amount) => `₦${Number(amount || 0).toLocaleString('en-NG')}`

export const storage = {
  get(key, fallback) {
    try {
      const saved = localStorage.getItem(`staywell:${key}`)
      return saved ? JSON.parse(saved) : fallback
    } catch (error) {
      console.error(`Could not read ${key} from local storage.`, error)
      return fallback
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(`staywell:${key}`, JSON.stringify(value))
    } catch (error) {
      console.error(`Could not save ${key} to local storage.`, error)
    }
  },
}

export const formatDate = (value) => value
  ? new Date(`${value}T12:00:00`).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
  : 'Select date'

export const isDateInRange = (date, start, end) => date >= start && date < end
export const shortId = () => `BK-${Math.floor(1000 + Math.random() * 9000)}`

export const today = () => {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export const currentYear = new Date().getFullYear()
