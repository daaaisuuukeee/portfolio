'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

const allTags = ['All', 'Editing', 'Writing', 'Interview', 'Web', 'Physicals']

export default function WorkPage() {
  const [works, setWorks] = useState<any[]>([])
  const [activeTag, setActiveTag] = useState('All')

  useEffect(() => {
    fetch('/api/works').then(r => r.json()).then(setWorks)
  }, [])

  const filtered = activeTag === 'All'
    ? works
    : works.filter(w => w.tags.toLowerCase().includes(activeTag.toLowerCase()))

  return (
    <main style={{ padding: '56px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '80px' }}>
       <Link href="/" className="blur-hover"style={{ textDecoration: 'none', color: 'inherit' }}>
  <h1 className="font-serif" style={{ fontSize: '32px', fontWeight: 300, letterSpacing: '0.02em', marginBottom: '4px' }}>赤井大祐</h1>
  <p style={{ fontSize: '13px', color: 'var(--muted)', letterSpacing: '0.08em' }}>AKAI DAISUKE</p>
</Link>
        <nav style={{ display: 'flex', gap: '32px', fontSize: '13px', letterSpacing: '0.06em', paddingTop: '8px' }}>
          <Link href="/" className="blur-hover" style={{ color: 'var(--muted)' }}>HOME</Link>
          <Link href="/blog" className="blur-hover" style={{ color: 'var(--muted)' }}>BLOG</Link>
        </nav>
      </div>

      <div style={{ display: 'flex', gap: '24px', marginBottom: '48px', fontSize: '12px', letterSpacing: '0.06em' }}>
        {allTags.map(tag => (
          <span
            key={tag}
            onClick={() => setActiveTag(tag)}
            style={{
              color: activeTag === tag ? 'var(--ink)' : 'var(--muted)',
              cursor: 'pointer',
              borderBottom: activeTag === tag ? '1px solid var(--ink)' : '1px solid transparent',
              paddingBottom: '2px',
            }}
          >
            {tag.toUpperCase()}
          </span>
        ))}
      </div>

      <div>
        {filtered.length === 0 ? (
          <p style={{ color: 'var(--muted)', fontSize: '13px' }}>該当する作品がありません</p>
        ) : (
          filtered.map(work => (
            <Link key={work.id} href={`/work/${work.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-hover" style={{ display: 'flex', alignItems: 'baseline', gap: '32px', padding: '20px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.06em', minWidth: '80px' }}>
                  {work.tags.toUpperCase()}
                </span>
                <span className="font-serif" style={{ fontSize: '18px', fontWeight: 300, flex: 1 }}>
                  {work.title}
                </span>
                <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{work.domain}</span>
                <span style={{ fontSize: '12px', color: 'var(--muted)', minWidth: '64px', textAlign: 'right' }}>{work.release}</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </main>
  )
}