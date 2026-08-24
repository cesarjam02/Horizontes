import { apiRequest, apiDownload } from './api.js'
const TOKEN_KEY = 'horizontes_admin_token'
export const defaultSettings = { extensions: ['pdf', 'doc', 'docx'], maxSizeMb: 10, requireAbstract: true }
const auth = () => ({ Authorization: `Bearer ${sessionStorage.getItem(TOKEN_KEY)}` })
export const getSettings = () => apiRequest('/settings')
export const saveSettings = (settings) => apiRequest('/settings', { method: 'PUT', headers: auth(), body: JSON.stringify(settings) })
export const getSubmissions = () => apiRequest('/submissions', { headers: auth() })
export const saveSubmission = (formData) => apiRequest('/submissions', { method: 'POST', body: formData })
export async function updateSubmission(id, status) { await apiRequest(`/submissions/${id}/status`, { method: 'PATCH', headers: auth(), body: JSON.stringify({ status }) }); return getSubmissions() }
export async function deleteSubmission(id) { await apiRequest(`/submissions/${id}`, { method: 'DELETE', headers: auth() }); return getSubmissions() }
export const downloadSubmission = (id, fileName) => apiDownload(`/submissions/${id}/file`, fileName, auth())
export const isAdminAuthenticated = () => Boolean(sessionStorage.getItem(TOKEN_KEY))
export async function loginAdmin(email, password) { const result = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); sessionStorage.setItem(TOKEN_KEY, result.token); return true }
export const logoutAdmin = () => sessionStorage.removeItem(TOKEN_KEY)
