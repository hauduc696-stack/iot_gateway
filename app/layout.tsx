import "./globals.css"
import "@/lib/mqttClient"
import { ReactNode } from "react"

export const metadata = {
  title: "PLC Dashboard",
  description: "S7-1200 Monitoring"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
