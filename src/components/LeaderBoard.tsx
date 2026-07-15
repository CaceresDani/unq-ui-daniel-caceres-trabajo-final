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
        width: "320px",
        height: "520px",
        padding: "30px 38px",
        borderRadius: "30px",
        backgroundColor: "#021a38",
        boxSizing: "border-box",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      <h2
        style={{
          marginBottom: "24px",
          textAlign: "center",
          fontSize: "30px",
        }}
      >
        Top 10
      </h2>

      {scores.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            fontStyle: "italic",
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
              padding: "14px 0",
              borderBottom: "1px solid #20324a",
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