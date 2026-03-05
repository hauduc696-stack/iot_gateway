import mqtt from "mqtt"
import mysql from "mysql2/promise"

let lastData: any = null

const client = mqtt.connect("mqtt://localhost:1883")

async function insertData(data: any) {

  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "123456",
    database: "plc_data"
  })

  const sql = `
    INSERT INTO data_PLC 
    (START, STOP, RUN, SETTING, ACTUAL)
    VALUES (?,?,?,?,?)
  `
  await db.execute(sql, [
    data.START,
    data.STOP,
    data.RUN,
    data.SETTING,
    data.ACTUAL
  ])
  await db.end()
}
client.on("connect", () => {
  console.log("MQTT Connected")
  client.subscribe("PLC/data")
})
client.on("message", async (topic, message) => {
  try {
    const data = JSON.parse(message.toString())
    const plc = data["S7-1200"][0].values
    const current = {
      START: plc.START,
      STOP: plc.STOP,
      RUN: plc.RUN,
      SETTING: plc.SETTING,
      ACTUAL: plc.ACTUAL
    }
    if (
      !lastData ||
      current.START !== lastData.START ||
      current.STOP !== lastData.STOP ||
      current.RUN !== lastData.RUN ||
      current.SETTING !== lastData.SETTING ||
      current.ACTUAL !== lastData.ACTUAL
    ) {
      await insertData(current)
      console.log("INSERT MYSQL:", current)
      lastData = current
    } else {
      console.log("DATA SAME → SKIP")
    }

  } catch (err) {
    console.log("MQTT ERROR:", err)
  }

})

export default client