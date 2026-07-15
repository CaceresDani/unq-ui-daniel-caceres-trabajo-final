type TimerProps = {
  secondsLeft: number;
};

function Timer({ secondsLeft }: TimerProps) {
  const percentage = (secondsLeft / 15) * 100;
  const color = `hsl(${percentage * 1.2}, 100%, 50%)`;

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        width: "clamp(90px, 18vw, 110px)",
      }}
    >
      <span
      style={{
          fontSize: "clamp(18px, 4vw, 24px)",
          fontWeight: 600,
        }}
      >{secondsLeft}s</span>

      <div
        style={{
          width: "110px",
          height: "clamp(4px, 1vw, 5px)",
          backgroundColor: "#ddd",
          borderRadius: "999px",
          overflow: "hidden",
          marginTop: "8px",
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            backgroundColor: color,
            transition:
              "width 1s linear, background-color 1s linear",
          }}
        />
      </div>
    </div>
  );
}

export default Timer;