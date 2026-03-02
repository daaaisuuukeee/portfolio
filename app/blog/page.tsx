'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

function fmtDate(iso: string) {
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`
}

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([])
  const [month, setMonth] = useState('')

  useEffect(() => {
    fetch('/api/posts').then(r => r.json()).then(setPosts)
  }, [])

  const filtered = month
    ? posts.filter(p => p.date?.slice(0, 7) === month)
    : posts

  return (
    <main style={{ padding: '56px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '80px' }}>
      <Link href="/" className="blur-hover" style={{ textDecoration: 'none', color: 'inherit' }}>
  <h1 className="font-serif" style={{ fontSize: '32px', fontWeight: 300, letterSpacing: '0.02em', marginBottom: '4px' }}>赤井大祐</h1>
  <p style={{ fontSize: '13px', color: 'var(--muted)', letterSpacing: '0.08em' }}>AKAI DAISUKE</p>
</Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px', paddingTop: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.1em' }}>絞り込み</span>
            <input type="month" value={month} onChange={e => setMonth(e.target.value)} style={{ fontSize: '11px', color: 'var(--ink)', border: '1px solid var(--border)', background: 'var(--bg)', padding: '4px 8px', outline: 'none' }} />
            {month && <button onClick={() => setMonth('')} style={{ fontSize: '11px', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer' }}>✕ クリア</button>}
          </div>
          <nav style={{ display: 'flex', gap: '32px', fontSize: '13px', letterSpacing: '0.06em' }}>
            <Link href="/" className="blur-hover" style={{ color: 'var(--muted)' }}>HOME</Link>
            <Link href="/work" className="blur-hover" style={{ color: 'var(--muted)' }}>WORK</Link>
          </nav>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: 'var(--muted)', fontSize: '14px' }}>該当する記事がありません</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderTop: '1px solid var(--border)', borderLeft: '1px solid var(--border)' }}>
          {filtered.map(post => (
  <Link key={post.id} href={`/blog/${post.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
    <div className="row-hover" style={{ padding: '32px', borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <p style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.06em', marginBottom: '16px' }}>{fmtDate(post.date)}</p>
      <p className="font-serif" style={{ fontSize: '17px', fontWeight: 300, lineHeight: 1.6, marginBottom: '12px' }}>{post.title}</p>
      <p style={{ fontSize: '12px', lineHeight: 1.8, color: 'var(--muted)' }}>{post.body?.slice(0, 60)}...</p>
    </div>
  </Link>
))}
        </div>
      )}
    </main>
  )
}