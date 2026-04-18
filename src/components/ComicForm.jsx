import { useState } from 'react'

const EMPTY = { title: '', author: '', publisher: '', year: '', coverUrl: '', description: '', genre: '' }

export default function ComicForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || EMPTY)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = () => {
    if (!form.title) return alert('El título es obligatorio')
    onSave({ ...form, year: form.year ? parseInt(form.year) : null })
  }

  return (
    <div style={{ background: '#16213e', border: '1px solid #e94560', borderRadius: 10, padding: 20, marginBottom: 24 }}>
      <h2 style={{ marginBottom: 16 }}>{initial ? 'Editar Comic' : 'Nuevo Comic'}</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <label>Título *</label>
          <input value={form.title} onChange={e => set('title', e.target.value)} />
        </div>
        <div>
          <label>Autor</label>
          <input value={form.author} onChange={e => set('author', e.target.value)} />
        </div>
        <div>
          <label>Editorial</label>
          <input value={form.publisher} onChange={e => set('publisher', e.target.value)} />
        </div>
        <div>
          <label>Año</label>
          <input type="number" value={form.year} onChange={e => set('year', e.target.value)} />
        </div>
        <div>
          <label>Género</label>
          <input value={form.genre} onChange={e => set('genre', e.target.value)} placeholder="Superhéroes, Manga, Terror..." />
        </div>
        <div>
          <label>URL de portada</label>
          <input value={form.coverUrl} onChange={e => set('coverUrl', e.target.value)} placeholder="https://..." />
        </div>
        <div style={{ gridColumn: '1/-1' }}>
          <label>Descripción</label>
          <textarea rows={3} value={form.description} onChange={e => set('description', e.target.value)} style={{ resize: 'vertical' }} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
        <button onClick={submit}>💾 Guardar</button>
        <button className="secondary" onClick={onCancel}>Cancelar</button>
      </div>
    </div>
  )
}
