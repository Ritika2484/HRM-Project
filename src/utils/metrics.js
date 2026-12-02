import { badges } from '../data/catalog.js'

export const formatPoints = (value) => new Intl.NumberFormat('en-IN').format(value)
export const shortDate = (value) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(new Date(value))
export const fullDate = (value) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))

export function getBadges(approved, employeeId) {
  const received = approved.filter((item) => item.recipientId === employeeId)

  return badges.map((badge) => {
    const matches = received
      .filter((item) => badge.id === 'excellence' || item.categoryId === badge.id)
      .sort((a, b) => a.reviewedAt.localeCompare(b.reviewedAt))
    const progress = matches.length

    return {
      ...badge,
      progress,
      percent: Math.min(100, Math.round((progress / badge.target) * 100)),
      unlockedAt: matches[badge.target - 1]?.reviewedAt ?? null,
    }
  })
}

export function getBalance(transactions, employeeId) {
  return transactions.reduce((balance, entry) => balance + (entry.employeeId === employeeId ? entry.points : 0), 0)
}

export function featuredRecognition(approved) {
  const now = Date.now()
  const recent = approved.filter(({ reviewedAt }) => {
    const age = now - new Date(reviewedAt).getTime()
    return age >= 0 && age <= 7 * 24 * 60 * 60 * 1000
  })
  const post = [...(recent.length ? recent : approved)]
    .sort((a, b) => b.points - a.points || b.reviewedAt.localeCompare(a.reviewedAt))[0]
  return { post, isRecent: recent.length > 0 }
}

export function recognitionByDepartment(employees, approved) {
  const departments = new Map()
  const employeeDepartments = new Map()

  for (const employee of employees) {
    const name = employee.department
    if (!departments.has(name)) departments.set(name, { name, headcount: 0, value: 0 })
    departments.get(name).headcount += 1
    employeeDepartments.set(employee.id, name)
  }

  for (const item of approved) {
    const department = departments.get(employeeDepartments.get(item.recipientId))
    if (department) department.value += 1
  }

  return [...departments.values()].sort((a, b) => b.value - a.value)
}

export function syncEmployeeStats(data) {
  const approved = data.nominations.filter((item) => item.status === 'approved')

  return {
    ...data,
    employees: data.employees.map((employee) => ({
      ...employee,
      points: getBalance(data.transactions, employee.id),
      earnedBadges: getBadges(approved, employee.id)
        .filter((badge) => badge.unlockedAt)
        .map(({ id, unlockedAt }) => ({ id, unlockedAt })),
      recognitionHistory: approved.filter((item) => item.recipientId === employee.id).map((item) => item.id),
    })),
  }
}

export function monthlySeries(count, series) {
  const now = new Date()

  return Array.from({ length: count }, (_, index) => {
    const start = new Date(now.getFullYear(), now.getMonth() - count + 1 + index, 1)
    const end = new Date(start.getFullYear(), start.getMonth() + 1, 1)
    const month = start.toLocaleDateString('en-IN', { month: 'short' })
    const row = { month }

    for (const [key, { entries, dateField, amount }] of Object.entries(series)) {
      row[key] = entries.reduce((total, entry) => {
        const date = new Date(entry[dateField])
        return date >= start && date < end ? total + (amount ? amount(entry) : 1) : total
      }, 0)
    }

    return row
  })
}
