import { categoryById, currentEmployeeId, rewards } from '../data/catalog.js'
import { createDemoData } from '../data/demo.js'
import { getBalance, syncEmployeeStats } from './metrics.js'

export function applyAction(data, action, { id, now, isAdmin }) {
  const fail = (error) => ({ error })
  const success = (changes, message) => ({ data: syncEmployeeStats({ ...data, ...changes }), message })
  const employeeExists = (employeeId) => data.employees.some((employee) => employee.id === employeeId)
  const replaceNomination = (record) => data.nominations.map((item) => item.id === record.id ? record : item)
  const message = action.message?.trim() ?? ''

  switch (action.type) {
    case 'nominate': {
      const { recipientId, categoryId } = action
      const category = categoryById[categoryId]
      if (recipientId === currentEmployeeId) return fail('Choose a colleague to recognize.')
      if (!employeeExists(recipientId) || !category?.id || !message || message.length > 600) {
        return fail('Select a colleague and category, and enter an appreciation message up to 600 characters.')
      }
      const nomination = {
        id, senderId: currentEmployeeId, recipientId, categoryId, points: category.points, message,
        status: 'pending', createdAt: now, reviewedAt: null, likes: [], comments: [],
      }
      return success({ nominations: [...data.nominations, nomination] }, 'Recognition submitted for HR review.')
    }
    case 'review': {
      if (!isAdmin) return fail('Switch to HR Admin to review nominations.')
      const nomination = data.nominations.find((item) => item.id === action.nominationId)
      if (nomination?.status !== 'pending') return fail('This nomination has already been reviewed.')
      const updated = { ...nomination, status: action.approve ? 'approved' : 'rejected', reviewedAt: now }
      const nominations = replaceNomination(updated)
      if (!action.approve) return success({ nominations }, 'Nomination rejected.')

      const transactions = [...data.transactions, {
        id, employeeId: updated.recipientId, points: updated.points, reason: categoryById[updated.categoryId].name,
        type: 'recognition', referenceId: updated.id, createdAt: now,
      }]
      return success({ nominations, transactions }, 'Nomination approved and points awarded.')
    }
    case 'like':
    case 'comment': {
      const post = data.nominations.find((item) => item.id === action.nominationId && item.status === 'approved')
      if (!post) return fail('This recognition is no longer available.')
      if (action.type === 'comment') {
        if (!message || message.length > 300) return fail('Write a comment up to 300 characters.')
        const comment = { id, authorId: currentEmployeeId, message, createdAt: now }
        return success({ nominations: replaceNomination({ ...post, comments: [...post.comments, comment] }) }, 'Comment posted.')
      }
      const likes = post.likes.includes(currentEmployeeId)
        ? post.likes.filter((employeeId) => employeeId !== currentEmployeeId)
        : [...post.likes, currentEmployeeId]
      return success({ nominations: replaceNomination({ ...post, likes }) })
    }
    case 'redeem': {
      const reward = rewards.find((item) => item.id === action.rewardId)
      if (!reward) return fail('This reward is unavailable.')
      if (getBalance(data.transactions, currentEmployeeId) < reward.cost) return fail('You do not have enough points.')
      const redemption = { id, employeeId: currentEmployeeId, rewardId: reward.id, points: reward.cost, createdAt: now }
      const transactions = [...data.transactions, {
        id: `debit-${id}`, employeeId: currentEmployeeId, points: -reward.cost, type: 'redemption',
        referenceId: id, reason: reward.name, createdAt: now,
      }]
      return success({ transactions, redemptions: [...data.redemptions, redemption] }, `${reward.name} redeemed.`)
    }
    case 'award': {
      if (!isAdmin) return fail('Switch to HR Admin to award points.')
      const { employeeId, points } = action
      if (!employeeExists(employeeId) || !Number.isSafeInteger(points) || points < 1 || points > 10000 || !message || message.length > 300) {
        return fail('Enter 1–10,000 whole points and a reason up to 300 characters.')
      }
      const transactions = [...data.transactions, { id, employeeId, points, reason: message, type: 'manual', createdAt: now }]
      return success({ transactions }, 'Performance points awarded.')
    }
    case 'reset':
      return isAdmin ? { data: createDemoData(), message: 'Demo data restored.' } : fail('Switch to HR Admin to reset the demo.')
    default:
      return fail('This action is unavailable.')
  }
}
