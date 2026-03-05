import { db } from "@/lib/db"
import { NextResponse } from "next/server"
import "@/lib/mqttClient"
export async function GET() {

  const [rows] = await db.query(`
    SELECT START, RUN, STOP
    FROM data_PLC
    ORDER BY id DESC
    LIMIT 1
  `)

  return NextResponse.json((rows as any)[0])
}