import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const data = await req.json()
  const work = await prisma.work.update({
    where: { id: Number(params.id) },
    data: {
  title: data.title,
  desc: data.description || '',
  tags: data.tags || '',
  type: data.tags?.split(',')[0]?.trim() || '',
  domain: data.domain || '',
  url: data.url || '',
}
  })
  return NextResponse.json(work)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  await prisma.work.delete({ where: { id: Number(params.id) } })
  return NextResponse.json({ ok: true })
}