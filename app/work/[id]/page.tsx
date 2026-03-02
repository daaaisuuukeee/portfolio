import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'

export default async function WorkDetailPage({ params }: { params: { id: string } }) {
  const work = await prisma.work.findUnique({ where: { id: Number(params.id) } })
  if (!work) notFound()

  return (
    <main style={{ padding: '56px', maxWidth: '720px' }}>
      <div style={{ marginBottom: '80px' }}>
        <Link href="/work" style={{ fontSize: '12px', color: 'var(--muted)', letterSpacing: '0.06em' }}>← WORK</Link>
      </div>

      <p style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.1em', marginBottom: '24px' }}>
        {work.tags.toUpperCase()}
      </p>

      <h1 className="font-serif" style={{ fontSize: '36px', fontWeight: 300, lineHeight: 1.5, marginBottom: '32px' }}>
        {work.title}
      </h1>

      <div style={{ display: 'flex', gap: '48px', marginBottom: '48px', paddingBottom: '32px', borderBottom: '1px solid var(--border)' }}>
        {work.domain && (
          <div>
            <p style={{ fontSize: '9px', letterSpacing: '0.28em', color: 'var(--muted)', marginBottom: '6px' }}>MEDIA</p>
            <p style={{ fontSize: '13px' }}>{work.domain}</p>
          </div>
        )}
        {work.release && (
          <div>
            <p style={{ fontSize: '9px', letterSpacing: '0.28em', color: 'var(--muted)', marginBottom: '6px' }}>DATE</p>
            <p style={{ fontSize: '13px' }}>{work.release}</p>
          </div>
        )}
        {work.url && (
  <div>
    <p style={{ fontSize: '9px', letterSpacing: '0.28em', color: 'var(--muted)', marginBottom: '6px' }}>LINK</p>
    <a href={work.url} target="_blank" style={{ fontSize: '13px', color: 'var(--ink)', textDecoration: 'underline' }}>記事を読む →</a>
  </div>
)}
      </div>

      {work.desc && (
        <p style={{ fontSize: '15px', lineHeight: 2, color: 'var(--ink)' }}>{work.desc}</p>
      )}
    </main>
  )
}