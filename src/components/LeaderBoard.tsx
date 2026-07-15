type LeaderboardEntry = {
  name: string;
  score: number;
};

type LeaderboardProps = {
  scores: LeaderboardEntry[];
};

function Leaderboard({ scores }: LeaderboardProps) {
  const topScores = scores.slice(0, 10);
  return (
    <section
      className="leaderboard leaderboard-scroll"
      aria-label="Tabla de mejores puntajes"
    >
      <h2 className="leaderboard__title">
        Top 10
      </h2>

      {topScores.length === 0 ? (
        <p className="leaderboard__empty">
          Aún no hay puntajes
        </p>
      ) : (
        <div className="leaderboard__list">
          {topScores.map((entry, index) => (
            <div
              className="leaderboard__entry"
              key={`${entry.name}-${entry.score}-${index}`}
            >
              <span
                className="leaderboard__player"
                title={entry.name}
              >
                {index + 1}. {entry.name}
              </span>

              <strong className="leaderboard__score">
                {entry.score}
              </strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Leaderboard;