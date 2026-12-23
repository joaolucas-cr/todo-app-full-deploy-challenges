function TodoElement({
  name,
  isDone,
  onChange,
  onDelete,
}: {
  name: string
  isDone: boolean
  onChange: (e: boolean) => Promise<void>
  onDelete: () => Promise<void>
}) {
  return (
    <div
      style={{
        marginTop: "1rem",
        width: "14rem",
        height: "1rem",
        padding: "0.5rem",
        border: "1px solid grey",
        borderRadius: "1rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>{name}</div>
      <div style={{ display: "flex" }}>
        <input
          style={{ cursor: "pointer" }}
          type="checkbox"
          checked={isDone}
          onChange={async () => await onChange(!isDone)}
        />
        <div style={{ color: "red", cursor: "pointer" }} onClick={onDelete}>
          X
        </div>
      </div>
    </div>
  )
}

export { TodoElement }
