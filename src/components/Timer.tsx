type TimerProps = {
  secondsLeft: number;
};

function Timer({ secondsLeft }: TimerProps) {
  const percentage = (secondsLeft / 15) * 100;
  const color = `hsl(${percentage * 1.2}, 100%, 50%)`;

  return (
    <div>
      <span>Tiempo: {secondsLeft}s</span>

      <div
        style={{
          width: "100%",
          height: "10px",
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
            transition: "width 1s linear, background-color 1s linear",
          }}
        />
      </div>
    </div>
  );
}

export default Timer;