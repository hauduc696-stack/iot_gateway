interface LightProps {
  active: number
  label: string
}

export default function Light({ active, label }: LightProps) {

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