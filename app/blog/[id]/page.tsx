import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'

function fmtDate(iso: string) {
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`
}

export default async function PostDetailPage({ params }: { params: { id: string } }) {
  const post = await prisma.post.findUnique({ where: { id: Number(params.id) } })
  if (!post) notFound()

  return (
    <main style={{ padding: '56px', maxWidth: '720px' }}>
      <div style={{ marginBottom: '80px' }}>
        <Link href="/blog" style={{ fontSize: '12px', color: 'var(--muted)', letterSpacing: '0.06em' }}>← BLOG</Link>
      </div>

      <p style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.1em', marginBottom: '24px' }}>
        {fmtDate(post.date.toISOString())}
      </p>

      <h1 className="font-serif" style={{ fontSize: '36px', fontWeight: 300, lineHeight: 1.5, marginBottom: '48px', paddingBottom: '32px', borderBottom: '1px solid var(--border)' }}>
        {post.title}
      </h1>

      <div style={{ fontSize: '15px', lineHeight: 2.1, whiteSpace: 'pre-wrap' }}>
        {post.body}
      </div>
    </main>
  )
}