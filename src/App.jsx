import { useState, useEffect } from 'react'
import axios from 'axios'
import ComicCard from './components/ComicCard'
import ComicForm from './components/ComicForm'

const API = import.meta.env.VITE_API_URL

export default function App() {
  const [comics, setComics] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)

  const fetchComics = async () => {
    const res = await axios.get(`${API}/comics`)
    setComics(res.data)
  }

  useEffect(() => { fetchComics() }, [])

  const handleSearch = async (e) => {
    const q = e.target.value
    setSearch(q)
    if (q.length > 1) {
      const res = await axios.get(`${API}/comics/search?q=${q}`)
      setComics(res.data)
    } else {
      fetchComics()
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este comic?')) return
    await axios.delete(`${API}/comics/${id}`)
    fetchComics()
  }

  const handleSave = async (comic) => {
    if (editing) {
      await axios.put(`${API}/comics/${editing.id}`, comic)
    } else {
      await axios.post(`${API}/comics`, comic)
    }
    setShowForm(false)
    setEditing(null)
    fetchComics()
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
      <h1 style={{ textAlign: 'center', marginBottom: 8 }}>📚 Catálogo de Comics</h1>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, marginTop: 20 }}>
        <input
          placeholder="🔍 Buscar comic..."
          value={search}
          onChange={handleSearch}
          style={{ flex: 1 }}
        />
        <button onClick={() => { setShowForm(true); setEditing(null) }}>+ Agregar</button>
      </div>

      {showForm && (
        <ComicForm
          initial={editing}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null) }}
        />
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 }}>
        {comics.map(c => (
          <ComicCard
            key={c.id}
            comic={c}
            onEdit={() => { setEditing(c); setShowForm(true) }}
            onDelete={() => handleDelete(c.id)}
          />
        ))}
        {comics.length === 0 && (
          <p style={{ color: '#aaa', gridColumn: '1/-1', textAlign: 'center', marginTop: 40 }}>
            No hay comics todavía. ¡Agrega el primero!
          </p>
        )}
      </div>
    </div>
  )
}
