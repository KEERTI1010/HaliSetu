export interface CorrectionRequest {
  id: string
  propertyId: string
  category: string
  requestedChange: string
  reason: string
  status: string
  date: string
}

export interface Complaint {
  id: string
  propertyId: string
  category: string
  subject: string
  description: string
  status: string
  date: string
}

export interface AssistedRequest {
  id: string
  propertyId: string
  outstanding: number
  reason: string
  status: string
  date: string
}

export interface Notification {
  id: string
  message: string
  read: boolean
  date: string
}

const K = {
  corrections: 'hs_corrections',
  complaints: 'hs_complaints',
  assisted: 'hs_assisted',
  notifications: 'hs_notifications',
}

function load(key: string): unknown[] {
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}
function save(key: string, data: unknown[]) { localStorage.setItem(key, JSON.stringify(data)) }

export function genId(prefix: string) { return `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}` }

export function getCorrections() { return load(K.corrections) as CorrectionRequest[] }
export function addCorrection(r: CorrectionRequest) { const a = load(K.corrections); a.push(r); save(K.corrections, a) }

export function deleteCorrection(id: string) {
  const a = load(K.corrections).filter((c) => (c as CorrectionRequest).id !== id)
  save(K.corrections, a)
}

export function getComplaints() { return load(K.complaints) as Complaint[] }
export function addComplaint(c: Complaint) { const a = load(K.complaints); a.push(c); save(K.complaints, a) }

export function deleteComplaint(id: string) {
  const a = load(K.complaints).filter((c) => (c as Complaint).id !== id)
  save(K.complaints, a)
}

export function getAssisted() { return load(K.assisted) as AssistedRequest[] }
export function addAssisted(r: AssistedRequest) { const a = load(K.assisted); a.push(r); save(K.assisted, a) }

export function deleteAssisted(id: string) {
  const a = load(K.assisted).filter((r) => (r as AssistedRequest).id !== id)
  save(K.assisted, a)
}

export function getNotifications() { return load(K.notifications) as Notification[] }
export function addNotification(n: Notification) { const a = load(K.notifications); a.push(n); save(K.notifications, a) }
export function markRead(id: string) {
  const a = load(K.notifications).map((n) => {
    const notif = n as Notification
    return notif.id === id ? { ...notif, read: true } : notif
  })
  save(K.notifications, a)
}
export function markAllRead() {
  const a = load(K.notifications).map((n) => ({ ...(n as Notification), read: true }))
  save(K.notifications, a)
}
