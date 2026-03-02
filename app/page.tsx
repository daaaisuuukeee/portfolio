import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function Home() {
 const profile = await prisma.profile.findUnique({ where: { id: 1 } }) 
 return (
    <main style={{ padding: '56px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '80px' }}>
      <Link href="/" className="blur-hover"style={{ textDecoration: 'none', color: 'inherit' }}>
  <h1 className="font-serif" style={{ fontSize: '32px', fontWeight: 300, letterSpacing: '0.02em', marginBottom: '4px' }}>赤井大祐</h1>
  <p style={{ fontSize: '13px', color: 'var(--muted)', letterSpacing: '0.08em' }}>AKAI DAISUKE</p>
</Link>
<nav style={{ display: 'flex', gap: '32px', fontSize: '13px', letterSpacing: '0.06em', paddingTop: '8px', alignItems: 'center' }}>
  <Link href="/work" className="blur-hover" style={{ color: 'var(--muted)' }}>WORK</Link>
  <Link href="/blog" className="blur-hover" style={{ color: 'var(--muted)' }}>BLOG</Link>
  {profile?.twitter && (
    <a href={profile.twitter} target="_blank" className="blur-hover" style={{ color: 'var(--muted)' }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    </a>
  )}
  {profile?.instagram && (
    <a href={profile.instagram} target="_blank" className="blur-hover" style={{ color: 'var(--muted)' }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
      </svg>
    </a>
  )}
  <Link href="/admin" className="blur-hover" style={{ color: 'var(--muted)', opacity: 0.4 }}>ADMIN</Link>
</nav>
      </div>
<img src="/hero.jpg" alt="" style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', marginBottom: '48px' }} />      <div style={{ maxWidth: '480px' }}>
        <p className="font-serif" style={{ fontSize: '22px', fontWeight: 300, lineHeight: 1.7, marginBottom: '24px' }}>
{profile?.role}        </p>
        <p style={{ fontSize: '14px', lineHeight: 1.9, color: 'var(--muted)' }}>
{profile?.bio}        </p>
      </div>
    </main>
  )
}