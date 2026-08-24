import { useEffect, useState } from 'react'
import { defaultSettings, getSettings, saveSubmission } from '../../services/journalStore.js'
import styles from './SubmissionModal.module.css'

export default function SubmissionModal({ onClose }) {
  const [settings, setSettings] = useState(defaultSettings)
  const [form, setForm] = useState({ title: '', author: '', email: '', area: '', abstract: '' })
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  useEffect(() => { getSettings().then(setSettings).catch(() => setError('No se pudo conectar con el servidor.')) }, [])
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!file) return setError('Selecciona el archivo del manuscrito.')
    const extension = file.name.split('.').pop()?.toLowerCase()
    if (!settings.extensions.includes(extension)) return setError(`Formato no permitido. Usa: ${settings.extensions.join(', ').toUpperCase()}.`)
    if (file.size > settings.maxSizeMb * 1024 * 1024) return setError(`El archivo supera el límite de ${settings.maxSizeMb} MB.`)
    const body = new FormData()
    Object.entries(form).forEach(([key, value]) => body.append(key, value))
    body.append('file', file)
    try { setLoading(true); await saveSubmission(body); setSent(true) } catch (requestError) { setError(requestError.message) } finally { setLoading(false) }
  }

  return <div className={styles.backdrop} role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="submission-title">
      <button className={styles.close} type="button" onClick={onClose} aria-label="Cerrar">×</button>
      {sent ? <div className={styles.success}><span>✓</span><h2>Manuscrito recibido</h2><p>Tu envío quedó pendiente de revisión editorial.</p><button type="button" onClick={onClose}>Volver a la revista</button></div> : <>
        <p className={styles.eyebrow}>Convocatoria editorial</p><h2 id="submission-title">Enviar manuscrito</h2>
        <p className={styles.lead}>Completa los datos principales. El equipo editorial revisará tu propuesta antes de publicarla.</p>
        <form onSubmit={submit}>
          <label>Título del artículo<input required name="title" value={form.title} onChange={update} /></label>
          <div className={styles.row}><label>Autor o autora<input required name="author" value={form.author} onChange={update} /></label><label>Correo electrónico<input required type="email" name="email" value={form.email} onChange={update} /></label></div>
          <label>Área de investigación<select required name="area" value={form.area} onChange={update}><option value="">Seleccionar área</option><option>Ciencias naturales y ambiente</option><option>Tecnología e innovación</option><option>Salud y bienestar</option><option>Educación y sociedad</option></select></label>
          <label>Resumen<textarea required={settings.requireAbstract} name="abstract" rows="4" value={form.abstract} onChange={update} /></label>
          <label className={styles.file}>Archivo del manuscrito<input required type="file" accept={settings.extensions.map((ext) => `.${ext}`).join(',')} onChange={(event) => setFile(event.target.files[0])} /><small>Formatos: {settings.extensions.join(', ').toUpperCase()} · Máximo {settings.maxSizeMb} MB</small></label>
          {error && <p className={styles.error} role="alert">{error}</p>}<button className={styles.submit} disabled={loading} type="submit">{loading ? 'Enviando…' : 'Enviar para revisión'}</button>
        </form>
      </>}
    </section>
  </div>
}
