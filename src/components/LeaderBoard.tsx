type LeaderboardEntry = {
  name: string;
  score: number;
};

type LeaderboardProps = {
  scores: LeaderboardEntry[];
};

function Leaderboard({ scores }: LeaderboardProps) {
  return (
    <div
      style={{
        width: "220px",
        maxHeight: "400px",
        overflowY: "auto",
        padding: "30px",
        borderRadius: "25px",
        backgroundColor: "#02152e",
        flexShrink: 0,
      }}
    >
      <h2
        style={{
          marginBottom: "10px",
          textAlign: "center",
        }}
      >
        Top 10
      </h2>

      {scores.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            opacity: 0.6,
            fontStyle: "italic",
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
              padding: "10px 0",
              borderBottom:
                index !== scores.length - 1
                  ? "1px solid #1e293b"
                  : "none",
            }}
          >
            <span>
              {index + 1}. {entry.name}
            </span>

            <strong>{entry.score}</strong>
          </div>
        ))
      )}
    </div>
  );
}

export default Leaderboard;