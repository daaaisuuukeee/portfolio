'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const ADMIN_ID = 'admin'
const ADMIN_PW = '1234'

function Login({ onSuccess }: { onSuccess: () => void }) {
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState(false)

  const submit = () => {
    if (id === ADMIN_ID && pw === ADMIN_PW) {
      onSuccess()
    } else {
      setErr(true)
    }
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div style={{ width: '320px', border: '1px solid var(--border)' }}>
        <div className="font-serif" style={{ fontSize: '18px', padding: '24px 28px 20px', borderBottom: '1px solid var(--border)', fontStyle: 'italic' }}>Admin</div>
        <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ fontSize: '9px', letterSpacing: '0.28em', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>ID</label>
            <input value={id} onChange={e => { setId(e.target.value); setErr(false) }} onKeyDown={e => e.key === 'Enter' && submit()} style={{ width: '100%', padding: '8px 0', border: 'none', borderBottom: '1px solid var(--border)', background: 'transparent', fontSize: '13px', outline: 'none' }} />
          </div>
          <div>
            <label style={{ fontSize: '9px', letterSpacing: '0.28em', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>PASSWORD</label>
            <input type="password" value={pw} onChange={e => { setPw(e.target.value); setErr(false) }} onKeyDown={e => e.key === 'Enter' && submit()} style={{ width: '100%', padding: '8px 0', border: 'none', borderBottom: '1px solid var(--border)', background: 'transparent', fontSize: '13px', outline: 'none' }} />
          </div>
          {err && <p style={{ fontSize: '11px', color: '#b03020', margin: 0 }}>IDまたはパスワードが違います</p>}
          <button onClick={submit} style={{ padding: '11px', background: 'var(--ink)', color: 'var(--bg)', border: 'none', fontSize: '10px', letterSpacing: '0.2em', cursor: 'pointer' }}>ログイン</button>
        </div>
      </div>
    </main>
  )
}

const inputStyle = { width: '100%', padding: '8px 0', border: 'none', borderBottom: '1px solid var(--border)', background: 'transparent', fontSize: '13px', outline: 'none' }
const labelStyle: React.CSSProperties = { fontSize: '9px', letterSpacing: '0.28em', color: 'var(--muted)', display: 'block', marginBottom: '8px' }
const taStyle: React.CSSProperties = { width: '100%', padding: '12px', border: '1px solid var(--border)', background: 'transparent', fontSize: '13px', outline: 'none', resize: 'vertical' }
const btnPrimary = { padding: '10px 24px', background: 'var(--ink)', color: 'var(--bg)', border: 'none', fontSize: '10px', letterSpacing: '0.15em', cursor: 'pointer' }
const btnGhost = { padding: '10px 20px', background: 'transparent', border: '1px solid var(--border)', fontSize: '10px', color: 'var(--muted)', cursor: 'pointer' }
const titleStyle: React.CSSProperties = { fontSize: '28px', fontWeight: 300, fontStyle: 'italic', marginBottom: '32px', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }

function ProfileSection() {
  const [form, setForm] = useState({ name: '赤井大祐', nameEn: 'Akai Daisuke', role: 'Editor / Writer · Tokyo', bio: '', twitter: '', instagram: '' })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/profile').then(r => r.json()).then(data => {
      if (data) setForm({ name: data.name, nameEn: data.nameEn, role: data.role, bio: data.bio, twitter: data.twitter, instagram: data.instagram })
    })
  }, [])

  const save = async () => {
    setSaving(true)
    await fetch('/api/profile', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <>
      <h2 className="font-serif" style={titleStyle}>プロフィール</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '16px' }}>
        <div><label style={labelStyle}>名前</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} /></div>
        <div><label style={labelStyle}>英語表記</label><input value={form.nameEn} onChange={e => setForm({ ...form, nameEn: e.target.value })} style={inputStyle} /></div>
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={labelStyle}>ROLE</label>
        <input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} style={inputStyle} />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={labelStyle}>BIO</label>
        <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} style={{ ...taStyle, minHeight: '100px', lineHeight: 1.9 }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
        <div><label style={labelStyle}>X (TWITTER) URL</label><input placeholder="https://..." value={form.twitter} onChange={e => setForm({ ...form, twitter: e.target.value })} style={inputStyle} /></div>
        <div><label style={labelStyle}>INSTAGRAM URL</label><input placeholder="https://..." value={form.instagram} onChange={e => setForm({ ...form, instagram: e.target.value })} style={inputStyle} /></div>
      </div>
      <button onClick={save} disabled={saving} style={btnPrimary}>
        {saved ? '保存しました' : saving ? '保存中...' : '保存'}
      </button>
    </>
  )
}

function AdminPanel() {
  const [sec, setSec] = useState('work-list')

  const [works, setWorks] = useState<any[]>([])
  const [workForm, setWorkForm] = useState({ title: '', tags: '', domain: '', description: '', url: '' })
  const [editingWork, setEditingWork] = useState<number | null>(null)

  const [posts, setPosts] = useState<any[]>([])
  const [postForm, setPostForm] = useState({ title: '', date: '', body: '' })
  const [editingPost, setEditingPost] = useState<number | null>(null)

  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/works').then(r => r.json()).then(setWorks)
    fetch('/api/posts').then(r => r.json()).then(setPosts)
  }, [])

  const saveWork = async () => {
    setSaving(true)
const payload = { title: workForm.title, tags: workForm.tags, domain: workForm.domain, description: workForm.description, url: workForm.url }    
if (editingWork) {
      const res = await fetch(`/api/works/${editingWork}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const updated = await res.json()
      setWorks(works.map(w => w.id === editingWork ? updated : w))
    } else {
      const res = await fetch('/api/works', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const created = await res.json()
      setWorks([...works, created])
    }
    setWorkForm({ title: '', tags: '', domain: '', description: '', url: '' })
    setEditingWork(null)
    setSaving(false)
    setSec('work-list')
  }

  const deleteWork = async (id: number) => {
    if (!confirm('削除しますか？')) return
    await fetch(`/api/works/${id}`, { method: 'DELETE' })
    setWorks(works.filter(w => w.id !== id))
  }

  const editWork = (w: any) => {
    setWorkForm({ title: w.title, tags: w.tags, domain: w.domain || '', description: w.desc || '', url: w.url || '' })
    setEditingWork(w.id)
    setSec('work-new')
  }

  const savePost = async () => {
    setSaving(true)
    const payload = { title: postForm.title, body: postForm.body, date: postForm.date }
    if (editingPost) {
      const res = await fetch(`/api/posts/${editingPost}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const updated = await res.json()
      setPosts(posts.map(p => p.id === editingPost ? updated : p))
    } else {
      const res = await fetch('/api/posts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const created = await res.json()
      setPosts([created, ...posts])
    }
    setPostForm({ title: '', date: '', body: '' })
    setEditingPost(null)
    setSaving(false)
    setSec('blog-list')
  }

  const deletePost = async (id: number) => {
    if (!confirm('削除しますか？')) return
    await fetch(`/api/posts/${id}`, { method: 'DELETE' })
    setPosts(posts.filter(p => p.id !== id))
  }

  const editPost = (p: any) => {
    setPostForm({ title: p.title, date: p.date?.slice(0, 10) || '', body: p.body || '' })
    setEditingPost(p.id)
    setSec('blog-new')
  }

  const sideBtn = (key: string, label: string) => (
    <button key={key} onClick={() => setSec(key)} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '9px 24px', background: 'none', border: 'none', fontSize: '12px', cursor: 'pointer', color: sec === key ? 'var(--ink)' : 'var(--muted)', boxShadow: sec === key ? 'inset 2px 0 0 var(--ink)' : 'none' }}>
      {label}
    </button>
  )

  return (
    <main style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: '200px', borderRight: '1px solid var(--border)', padding: '40px 0', flexShrink: 0 }}>
        <Link href="/" style={{ display: 'block', padding: '0 24px 32px', fontSize: '13px', color: 'var(--muted)' }}>← サイトに戻る</Link>
        <div style={{ fontSize: '9px', letterSpacing: '0.3em', color: 'var(--muted)', padding: '0 24px', marginBottom: '8px' }}>WORK</div>
        {sideBtn('work-list', '一覧')}
        {sideBtn('work-new', '新規追加')}
        <div style={{ fontSize: '9px', letterSpacing: '0.3em', color: 'var(--muted)', padding: '20px 24px 8px' }}>BLOG</div>
        {sideBtn('blog-list', '一覧')}
        {sideBtn('blog-new', '新規作成')}
        <div style={{ fontSize: '9px', letterSpacing: '0.3em', color: 'var(--muted)', padding: '20px 24px 8px' }}>SITE</div>
        {sideBtn('profile', 'プロフィール')}
        {sideBtn('top-photo', 'トップ写真')}
      </aside>

      <div style={{ flex: 1, padding: '40px 52px' }}>

        {sec === 'work-list' && (
          <>
            <h2 className="font-serif" style={titleStyle}>Work</h2>
            {works.length === 0 ? (
              <p style={{ color: 'var(--muted)', fontSize: '13px' }}>まだ作品がありません</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>{['title', 'tags', 'domain', ''].map(h => <th key={h} style={{ textAlign: 'left', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '9px', letterSpacing: '0.2em', color: 'var(--muted)' }}>{h.toUpperCase()}</th>)}</tr>
                </thead>
                <tbody>
                  {works.map(w => (
                    <tr key={w.id}>
                      <td style={{ padding: '14px 0', borderBottom: '1px solid var(--border)', fontSize: '13px' }}>{w.title}</td>
                      <td style={{ padding: '14px 0', borderBottom: '1px solid var(--border)', fontSize: '11px', color: 'var(--muted)' }}>{w.tags}</td>
                      <td style={{ padding: '14px 0', borderBottom: '1px solid var(--border)', fontSize: '11px', color: 'var(--muted)' }}>{w.domain}</td>
                      <td style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                        <button onClick={() => editWork(w)} style={{ background: 'none', border: 'none', fontSize: '10px', color: 'var(--muted)', cursor: 'pointer', marginRight: '12px' }}>edit</button>
                        <button onClick={() => deleteWork(w.id)} style={{ background: 'none', border: 'none', fontSize: '10px', color: 'var(--muted)', cursor: 'pointer' }}>del</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        {sec === 'work-new' && (
          <>
            <h2 className="font-serif" style={titleStyle}>{editingWork ? '作品を編集' : '作品を追加'}</h2>
            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>URL</label>
              <input placeholder="https://..." value={workForm.url} onChange={e => setWorkForm({ ...workForm, url: e.target.value })} style={inputStyle} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '16px' }}>
              <div><label style={labelStyle}>TITLE</label><input value={workForm.title} onChange={e => setWorkForm({ ...workForm, title: e.target.value })} style={inputStyle} /></div>
              <div><label style={labelStyle}>TAGS</label><input placeholder="Editing, Writing ..." value={workForm.tags} onChange={e => setWorkForm({ ...workForm, tags: e.target.value })} style={inputStyle} /></div>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>DOMAIN / 掲載誌</label>
              <input value={workForm.domain} onChange={e => setWorkForm({ ...workForm, domain: e.target.value })} style={inputStyle} />
            </div>
            <div style={{ marginBottom: '32px' }}>
              <label style={labelStyle}>DESCRIPTION</label>
              <textarea value={workForm.description} onChange={e => setWorkForm({ ...workForm, description: e.target.value })} style={{ ...taStyle, minHeight: '120px' }} />
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={saveWork} disabled={saving} style={btnPrimary}>{saving ? '保存中...' : '保存'}</button>
              <button onClick={() => { setSec('work-list'); setEditingWork(null); setWorkForm({ title: '', tags: '', domain: '', description: '', url: '' }) }} style={btnGhost}>キャンセル</button>
            </div>
          </>
        )}

        {sec === 'blog-list' && (
          <>
            <h2 className="font-serif" style={titleStyle}>Blog</h2>
            {posts.length === 0 ? (
              <p style={{ color: 'var(--muted)', fontSize: '13px' }}>まだ記事がありません</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>{['date', 'title', ''].map(h => <th key={h} style={{ textAlign: 'left', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '9px', letterSpacing: '0.2em', color: 'var(--muted)' }}>{h.toUpperCase()}</th>)}</tr>
                </thead>
                <tbody>
                  {posts.map(p => (
                    <tr key={p.id}>
                      <td style={{ padding: '14px 0', borderBottom: '1px solid var(--border)', fontSize: '11px', color: 'var(--muted)', minWidth: '100px' }}>{p.date?.slice(0, 10)}</td>
                      <td style={{ padding: '14px 0', borderBottom: '1px solid var(--border)', fontSize: '13px' }}>{p.title}</td>
                      <td style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                        <button onClick={() => editPost(p)} style={{ background: 'none', border: 'none', fontSize: '10px', color: 'var(--muted)', cursor: 'pointer', marginRight: '12px' }}>edit</button>
                        <button onClick={() => deletePost(p.id)} style={{ background: 'none', border: 'none', fontSize: '10px', color: 'var(--muted)', cursor: 'pointer' }}>del</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        {sec === 'blog-new' && (
          <>
            <h2 className="font-serif" style={titleStyle}>{editingPost ? '記事を編集' : '記事を書く'}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '16px' }}>
              <div><label style={labelStyle}>TITLE</label><input value={postForm.title} onChange={e => setPostForm({ ...postForm, title: e.target.value })} style={inputStyle} /></div>
              <div><label style={labelStyle}>DATE</label><input type="date" value={postForm.date} onChange={e => setPostForm({ ...postForm, date: e.target.value })} style={inputStyle} /></div>
            </div>
            <div style={{ marginBottom: '32px' }}>
              <label style={labelStyle}>本文</label>
              <textarea value={postForm.body} onChange={e => setPostForm({ ...postForm, body: e.target.value })} style={{ ...taStyle, minHeight: '240px', lineHeight: 1.9 }} />
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={savePost} disabled={saving} style={btnPrimary}>{saving ? '保存中...' : '公開'}</button>
              <button onClick={() => { setSec('blog-list'); setEditingPost(null); setPostForm({ title: '', date: '', body: '' }) }} style={btnGhost}>キャンセル</button>
            </div>
          </>
        )}

        {sec === 'profile' && <ProfileSection />}

        {sec === 'top-photo' && (
          <>
            <h2 className="font-serif" style={titleStyle}>トップ写真</h2>
            <p style={{ color: 'var(--muted)', fontSize: '13px' }}>近日実装予定</p>
          </>
        )}

      </div>
    </main>
  )
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  return authed ? <AdminPanel /> : <Login onSuccess={() => setAuthed(true)} />
}