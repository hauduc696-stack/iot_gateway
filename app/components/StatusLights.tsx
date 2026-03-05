import { PLCStatus } from "../types/plc"
import Light from "./Light"

interface Props {
  status: PLCStatus
}

export default function StatusLights({ status }: Props) {

  return (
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
  )
}