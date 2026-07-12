type ScoreBoardProps = {
  score: number;
};

function ScoreBoard({ score }: ScoreBoardProps) {
  return (
    <section className="score-board">
      <h2>Puntaje</h2>
      <p>{score}</p>
    </section>
  );
}

export default ScoreBoard;
