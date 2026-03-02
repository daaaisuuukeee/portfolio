import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const data = await req.json()
  const post = await prisma.post.update({ where: { id: Number(params.id) }, data })
  return NextResponse.json(post)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  await prisma.post.delete({ where: { id: Number(params.id) } })
  return NextResponse.json({ ok: true })
}