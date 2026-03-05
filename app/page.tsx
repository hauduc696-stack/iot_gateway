"use client"
import { useEffect, useState } from "react"
import { Bar } from "react-chartjs-2"
import {
  Chart,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js"

import { PLCStatus, RuntimeHistory } from "./types/plc"

Chart.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
)
export default function Home() {

  const [status, setStatus] = useState<PLCStatus>({
    START: 0,
    RUN: 0,
    STOP: 0
  })
  const [chart, setChart] = useState<RuntimeHistory[]>([])
  const loadStatus = async () => {

    try {
      const res = await fetch("/api/status")
      const data: PLCStatus = await res.json()

      setStatus(data)

    } catch (err) {
      console.error(err)
    }

  }
  const loadChart = async () => {

    try {

      const res = await fetch("/api/timeactive")
      const data: RuntimeHistory[] = await res.json()

      setChart(data)

    } catch (err) {
      console.error(err)
    }

  }
  useEffect(() => {
    loadStatus()
    loadChart()

    const statusInterval = setInterval(loadStatus, 50)
    const chartInterval = setInterval(loadChart, 50)

    return () => {
      clearInterval(statusInterval)
      clearInterval(chartInterval)
    }

  }, [])

  const chartData = {
    labels: chart.map(x => x.id),
    datasets: [
      {
        label: "Time Active (min)",
        data: chart.map(x => x.time_active)
      }
    ]
  }
  return (
    <div
      style={{
        background: "#000000",
        color: "white",
        minHeight: "100vh",
        textAlign: "center",
        fontFamily: "Arial"
      }}
    >
      <h2 style={{ paddingTop: "30px" }}>
        PLC MONITOR
      </h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          marginTop: "40px"
        }}
      >

        <Light active={status.START} label="START" />

        <Light active={status.RUN} label="RUN" />

        <Light active={status.STOP} label="STOP" />

      </div>
      <div
        style={{
          width: "700px",
          margin: "auto",
          marginTop: "50px"
        }}
      >
        <Bar
          data={chartData}
          options={{
            animation: false,
            plugins: {
              legend: {
                labels: { color: "white" }
              }
            },
            scales: {
              x: { ticks: { color: "white" } },
              y: { ticks: { color: "white" } }
            }
          }}
        />
      </div>

    </div>
  )
}
interface LightProps {
  active: number
  label: string
}
function Light({ active, label }: LightProps) {

  return (
    <div style={{ textAlign: "center" }}>

      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: active ? "#ef4444" : "gray"
        }}
      />
      <p>{label}</p>
    </div>
  )
}