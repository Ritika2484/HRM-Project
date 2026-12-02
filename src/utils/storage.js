// Keep reading existing demo records after the rebrand.
export const storageKey = 'kudos360-demo-v1'

export function readDemoData() {
  try {
    const data = JSON.parse(window.localStorage.getItem(storageKey))
    return data?.version === 1 && Array.isArray(data.employees) && Array.isArray(data.nominations) &&
      Array.isArray(data.transactions) && Array.isArray(data.redemptions) ? data : null
  } catch {
    return null
  }
}

export function saveDemoData(data) {
  window.localStorage.setItem(storageKey, JSON.stringify(data))
}
