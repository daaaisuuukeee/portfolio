import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  const profile = await prisma.profile.findUnique({ where: { id: 1 } })
  return NextResponse.json(profile)
}

export async function PUT(req: Request) {
  const data = await req.json()
  const profile = await prisma.profile.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  })
  return NextResponse.json(profile)
}