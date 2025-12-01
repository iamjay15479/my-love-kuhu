import React, { useEffect, useState } from 'react'

type Page = 'home' | 'story' | 'gallery' | 'music' | 'contact'

const photos = [
  '/assets/photo1.jpg',
  '/assets/photo2.jpg',
  '/assets/photo3.jpg',
  '/assets/photo4.jpg',
  '/assets/photo5.jpg',
  '/assets/photo6.jpg',
]

export default function App(): JSX.Element {
  const [page, setPage] = useState<Page>('home')
  const [note, setNote] = useState('')
  const [typed, setTyped] = useState('')

  const poem = `From 25 April,
At Allen coaching doors,
A moment happened softly
That my heart forever adores.

Your smile was a sunrise,
Your voice was a song,
And since that first meet-up,
My heart knew where it belonged.

Jannah & Kuhu,
Seven months of love so true,
Every day feels special
Because my world begins with you.`

  useEffect(() => {
    let i = 0
    setTyped('')
    const id = setInterval(() => {
      setTyped(poem.slice(0, i))
      i++
      if (i > poem.length) clearInterval(id)
    }, 35)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="app">
      <header className="header">
        <div className="brand">Jannah ❤️ Kuhu — 7 Months of Love</div>
        <nav className="nav">
          <button onClick={() => setPage('home')} className={page==='home' ? 'active' : ''}>Home</button>
          <button onClick={() => setPage('story')} className={page==='story' ? 'active' : ''}>Our Story</button>
          <button onClick={() => setPage('gallery')} className={page==='gallery' ? 'active' : ''}>Gallery</button>
          <button onClick={() => setPage('music')} className={page==='music' ? 'active' : ''}>Music</button>
          <button onClick={() => setPage('contact')} className={page==='contact' ? 'active' : ''}>Message</button>
        </nav>
      </header>

      <main className="main">
        {page === 'home' && (
          <section className="section hero">
            <h1>Celebrating 7 Beautiful Months Together</h1>
            <p className="love">I Love You KUHU So Much</p>
            <p className="subtitle">Every moment with you is a new favorite memory.</p>
          </section>
        )}

        {page === 'story' && (
          <section className="section">
            <h2>Our Story — First Meet</h2>
            <p className="meta">25/04/2025 · Allen Coaching Centre</p>
            <pre className="poem">{typed}</pre>
          </section>
        )}

        {page === 'gallery' && (
          <section className="section">
            <h2>Gallery</h2>
            <div className="grid">
              {photos.map((p, i) => (
                <div key={i} className="card">
                  <img src={p} alt={`photo ${i+1}`} />
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'music' && (
          <section className="section">
            <h2>Music</h2>
            <audio controls src={'/assets/kinna_sona.mp3'} />
          </section>
        )}

        {page === 'contact' && (
          <section className="section">
            <h2>Leave a Note</h2>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Write a short dedication..." />
            <div className="actions">
              <button onClick={() => alert('Saved: ' + note)}>Save</button>
            </div>
            <div className="dedication">
              <strong>Auto dedication:</strong>
              <p>I Love You KUHU So Much</p>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">Made with ♥ — happy 7 months, Kuhu</footer>
    </div>
  )
}
