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
      }}
    >
      <span>{secondsLeft}s</span>

      <div
        style={{
          width: "110px",
          height: "5px",
          backgroundColor: "#ddd",
          borderRadius: "5px",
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