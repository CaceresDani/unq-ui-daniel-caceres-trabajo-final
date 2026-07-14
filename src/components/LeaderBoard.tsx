type Score = {
  name: string;
  score: number;
};

type LeaderboardProps = {
  scores: Score[];
};

function Leaderboard({ scores }: LeaderboardProps) {
  return (
    <div
      style={{
        width: "250px",
        minHeight: "350px",
        padding: "20px",
        borderRadius: "20px",
        backgroundColor: "#081225",
        textAlign: "left",
      }}
    >
      <h3>Top 10</h3>

      {scores.length === 0 ? (
        <p>Aún no hay puntajes</p>
      ) : (
        scores.map((score, index) => (
          <div
            key={`${score.name}-${score.score}`}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <span>
              {index + 1}. {score.name}
            </span>

            <span>{score.score}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default Leaderboard;