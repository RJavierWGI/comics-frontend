export default function ComicCard({ comic, onEdit, onDelete }) {
  return (
    <div style={{
      background: '#16213e',
      borderRadius: 10,
      overflow: 'hidden',
      border: '1px solid #0f3460',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {comic.coverUrl ? (
        <img
          src={comic.coverUrl}
          alt={comic.title}
          style={{ width: '100%', height: 240, objectFit: 'cover' }}
          onError={e => e.target.style.display = 'none'}
        />
      ) : (
        <div style={{ height: 240, background: '#0f3460', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>
          📕
        </div>
      )}

      <div style={{ padding: 12, flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h2 style={{ fontSize: 15, color: '#e94560' }}>{comic.title}</h2>
        <p style={{ fontSize: 13, color: '#aaa' }}>{comic.author} · {comic.year}</p>
        {comic.genre && <span style={{ fontSize: 11, background: '#0f3460', borderRadius: 4, padding: '2px 6px', alignSelf: 'flex-start' }}>{comic.genre}</span>}
        {comic.description && <p style={{ fontSize: 12, color: '#bbb', marginTop: 4 }}>{comic.description.slice(0, 80)}{comic.description.length > 80 ? '...' : ''}</p>}

        <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
          <button className="secondary" onClick={onEdit} style={{ flex: 1 }}>✏️ Editar</button>
          <button className="danger" onClick={onDelete} style={{ flex: 1 }}>🗑️</button>
        </div>
      </div>
    </div>
  )
}
