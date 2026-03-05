import { db } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {

  const [rows] = await db.query(`
    SELECT id, time_active
    FROM runtime_history
    ORDER BY id DESC
    LIMIT 10
  `)

  return NextResponse.json(rows)
}