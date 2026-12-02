import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { useMatch } from 'react-router-dom'
import { currentEmployeeId } from '../data/catalog.js'
import { createDemoData } from '../data/demo.js'
import { applyAction } from '../utils/actions.js'
import { readDemoData, saveDemoData, storageKey } from '../utils/storage.js'

const KudosContext = createContext(null)

function makeId() {
  return Array.from(crypto.getRandomValues(new Uint32Array(4)), (part) => part.toString(16).padStart(8, '0')).join('')
}

export function KudosProvider({ children }) {
  const [data, setData] = useState(() => readDemoData() ?? createDemoData())
  const snapshot = useRef(data)
  const isAdmin = Boolean(useMatch('/hr/*'))
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    function updateFromStorage(event) {
      if (event.key !== storageKey) return
      const saved = readDemoData()
      if (saved) {
        snapshot.current = saved
        setData(saved)
      }
    }

    window.addEventListener('storage', updateFromStorage)
    try {
      if (!readDemoData()) saveDemoData(snapshot.current)
    } catch {
      toast('Browser storage is unavailable. Changes cannot be saved.', 'error')
    }
    return () => window.removeEventListener('storage', updateFromStorage)
  }, [])

  function toast(message, type = 'success') {
    const id = makeId()
    setToasts((previous) => [...previous.slice(-2), { id, message, type }])
    window.setTimeout(() => dismissToast(id), 4500)
  }

  function dismissToast(id) {
    setToasts((previous) => previous.filter((item) => item.id !== id))
  }

  async function run(action) {
    function commit() {
      const latest = readDemoData() ?? snapshot.current
      const result = applyAction(latest, action, { id: makeId(), now: new Date().toISOString(), isAdmin })
      if (result.error) {
        toast(result.error, 'error')
        return false
      }
      saveDemoData(result.data)
      snapshot.current = result.data
      setData(result.data)
      if (result.message) toast(result.message)
      return true
    }

    try {
      return navigator.locks
        ? await navigator.locks.request(storageKey, commit)
        : commit()
    } catch {
      toast('Unable to save changes in this browser. Please try again.', 'error')
      return false
    }
  }

  const employees = Object.fromEntries(data.employees.map((employee) => [employee.id, employee]))
  const approved = data.nominations.filter((item) => item.status === 'approved')
  const pending = data.nominations.filter((item) => item.status === 'pending')

  return (
    <KudosContext.Provider value={{
      data, employees, approved, pending, employee: employees[currentEmployeeId],
      isAdmin, run, toast, toasts, dismissToast,
    }}>
      {children}
    </KudosContext.Provider>
  )
}

export function useKudos() {
  return useContext(KudosContext)
}
