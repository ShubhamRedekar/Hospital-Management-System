import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const patients = await prisma.patient.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json(patients);
  } catch (error) {
    return NextResponse.json({ error: "Database error", details: String(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body.name !== "string" || typeof body.age !== "number") {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }
    const created = await prisma.patient.create({ data: { name: body.name, age: body.age, condition: body.condition ?? null } });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Database error", details: String(error) }, { status: 500 });
  }
}


