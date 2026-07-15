type ScoreBoardProps = {
  score: number;
};

function ScoreBoard({ score }: ScoreBoardProps) {
  return (
    <section
      style={{
        width: "180px",
        padding: "28px 20px",
        backgroundColor: "#021a38",
        border: "1px solid #20324a",
        borderRadius: "24px",
        textAlign: "center",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          margin: "0 0 14px",
          fontSize: "28px",
        }}
      >
        Puntaje
      </h2>

      <p
        style={{
          margin: 0,
          fontSize: "36px",
          fontWeight: "bold",
          color: "#a9c9ef",
        }}
      >
        {score}
      </p>
    </section>
  );
}

export default ScoreBoard;