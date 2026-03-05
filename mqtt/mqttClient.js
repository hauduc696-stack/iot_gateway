import mqtt from "mqtt"
import { db } from "@/lib/db"

const client = mqtt.connect("mqtt://localhost")

client.on("connect", () => {

  console.log("MQTT Connected")

  client.subscribe("PLC/data")

})

client.on("message", async (_, message) => {

  try {

    const data = JSON.parse(message.toString())

    const values = data["S7-1200"][0].values

    const start = parseInt(values.START)
    const stop = parseInt(values.STOP)
    const run = parseInt(values.RUN)

    await db.query(
      `INSERT INTO data_PLC (START,RUN,STOP)
       VALUES (?,?,?)`,
      [start, run, stop]
    )

  } catch (err) {

    console.log(err)

  }

})

export default client