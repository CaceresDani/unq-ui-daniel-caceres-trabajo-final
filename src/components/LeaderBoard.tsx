type LeaderboardEntry = {
  name: string;
  score: number;
};

type LeaderboardProps = {
  scores: LeaderboardEntry[];
};

function Leaderboard({ scores }: LeaderboardProps) {
  return (
    <section
      className="leaderboard-scroll"
      style={{
        width: "min(100%, 320px)",
        height: "clamp(300px, 60vh, 520px)",
        padding: "clamp(18px, 4vw, 30px)",
        borderRadius: "clamp(18px, 4vw, 30px)",
        backgroundColor: "#021a38",
        boxSizing: "border-box",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      <h2
        style={{
          margin: "0 0 clamp(16px, 3vw, 24px)",
          textAlign: "center",
          fontSize: "clamp(22px, 5vw, 30px)",
        }}
      >
        Top 10
      </h2>

      {scores.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            fontStyle: "italic",
            fontSize: "clamp(14px, 3vw, 18px)",
            opacity: 0.6,
          }}
        >
          Aún no hay puntajes
        </p>
      ) : (
        scores.map((entry, index) => (
          <div
            key={`${entry.name}-${entry.score}-${index}`}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "clamp(10px, 2vw, 14px) 0",
              borderBottom: "1px solid #20324a",
              fontSize: "clamp(14px, 3vw, 18px)",
            }}
          >
            <span>
              {index + 1}. {entry.name}
            </span>

            <strong>{entry.score}</strong>
          </div>
        ))
      )}
    </section>
  );
}

export default Leaderboard;