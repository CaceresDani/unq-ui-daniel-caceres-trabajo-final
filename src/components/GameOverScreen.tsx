type GameOverScreenProps = {
  finalScore: number;
  wordCount: number;
  onRestart: () => void;
};

function GameOverScreen({ finalScore, wordCount, onRestart }: GameOverScreenProps) {
  return (
    <div className="game-over">
      <h2>¡Partida finalizada!</h2>
      <p>Palabras encadenadas: {wordCount}</p>
      <p>Puntaje final: {finalScore}</p>
      <button onClick={onRestart}>Jugar de nuevo</button>
    </div>
  );
}

export default GameOverScreen;
