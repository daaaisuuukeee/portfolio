import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  const posts = await prisma.post.findMany({ orderBy: { date: 'desc' } })
  return NextResponse.json(posts)
}

export async function POST(req: Request) {
  const data = await req.json()
  const post = await prisma.post.create({
    data: {
      title: data.title,
      body: data.body || '',
      date: new Date(data.date),
    }
  })
  return NextResponse.json(post)
}