"use client"

import { Bar } from "react-chartjs-2"
import {
  Chart,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js"

import { RuntimeHistory } from "../types/plc"

Chart.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
)

interface Props {
  data: RuntimeHistory[]
}

export default function RuntimeChart({ data }: Props) {

  const chartData = {
    labels: data.map(x => x.id),
    datasets: [
      {
        label: "Time Active (min)",
        data: data.map(x => x.time_active),
        backgroundColor: "rgba(239,68,68,0.7)",
        borderRadius: 6
      }
    ]
  }

  return (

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
              labels: {
                color: "white"
              }
            }
          },

          scales: {
            x: {
              ticks: { color: "white" }
            },
            y: {
              ticks: { color: "white" }
            }
          }

        }}
      />

    </div>

  )
}