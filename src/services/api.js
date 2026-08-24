const API_URL = import.meta.env.VITE_API_URL ?? '/api'

export async function apiRequest(path, options = {}) {
  const isFormData = options.body instanceof FormData
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...(isFormData ? {} : { 'Content-Type': 'application/json' }), ...options.headers },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Error ${response.status}`)
  }
  if (response.status === 204) return null
  return response.json()
}

export async function apiDownload(path, fileName, headers = {}) {
  const response = await fetch(`${API_URL}${path}`, { headers })
  if (!response.ok) throw new Error('No se pudo descargar el archivo.')
  const url = URL.createObjectURL(await response.blob())
  const link = document.createElement('a')
  link.href = url; link.download = fileName; link.click(); URL.revokeObjectURL(url)
}
