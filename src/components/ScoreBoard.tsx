type ScoreBoardProps = {
  score: number;
};

function ScoreBoard({ score }: ScoreBoardProps) {
  return (
    <section
      style={{
        width: "clamp(140px, 35vw, 180px)",
        padding: "clamp(18px, 4vw, 28px) clamp(14px, 3vw, 20px)",
        backgroundColor: "#021a38",
        border: "1px solid #20324a",
        borderRadius: "clamp(16px, 4vw, 24px)",
        textAlign: "center",
        boxSizing: "border-box",
        flexShrink: 0,
      }}
      aria-label={`Puntaje actual: ${score}`}
    >
      <h2
        style={{
          margin: "0 0 clamp(8px, 2vw, 14px)",
          fontSize: "clamp(20px, 5vw, 28px)",
        }}
      >
        Puntaje
      </h2>

      <p
        style={{
          margin: 0,
          fontSize: "clamp(28px, 8vw, 36px)",
          lineHeight: 1,
          fontWeight: "bold",
          color: "#a9c9ef",
        }}
        aria-live="polite"
      >
        {score}
      </p>
    </section>
  );
}

export default ScoreBoard;