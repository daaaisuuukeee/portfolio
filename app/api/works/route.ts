import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  const works = await prisma.work.findMany({ orderBy: { order: 'asc' } })
  return NextResponse.json(works)
}

export async function POST(req: Request) {
  const data = await req.json()
  const work = await prisma.work.create({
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