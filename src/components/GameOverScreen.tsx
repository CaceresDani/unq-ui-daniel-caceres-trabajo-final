import { useState } from "react";

type GameOverScreenProps = {
  finalScore: number;
  wordCount: number;
  words: string[];
  onRestart: () => void;
  onSave: (name: string) => void;
};

function GameOverScreen({
  finalScore,
  wordCount,
  words,
  onRestart,
  onSave,
}: GameOverScreenProps) {
  const [name, setName] = useState("");

  const normalizedName = name.trim().toUpperCase();
  const canSave = normalizedName.length > 0;

  const handleSave = () => {
    if (!canSave) return;

    onSave(normalizedName);
  };

  return (
    <main
      style={{
        width: "100%",
        minHeight: "100dvh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "12px",
        boxSizing: "border-box",
      }}
    >
      <section
        style={{
          width: "min(100%, 760px)",
          padding: "clamp(16px, 2.5vh, 28px)",
          border: "1px solid #273449",
          borderRadius: "clamp(16px, 3vw, 24px)",
          backgroundColor: "#081a32",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
          textAlign: "center",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            margin: "0 0 6px",
            fontSize: "clamp(28px, 5vw, 42px)",
            lineHeight: 1.1,
          }}
        >
          ¡Partida finalizada!
        </h1>

        <p
          style={{
            margin: "0 0 clamp(14px, 2.5vh, 22px)",
            fontSize: "clamp(14px, 2.5vh, 18px)",
            opacity: 0.7,
          }}
        >
          Se terminó el tiempo
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "clamp(30px, 7vw, 60px)",
            marginBottom: "clamp(16px, 2.5vh, 24px)",
          }}
        >
          <div
            style={{
              minWidth: "110px",
            }}
          >
            <p
              style={{
                margin: "0 0 8px",
                fontSize: "clamp(14px, 3vw, 18px)",
                opacity: 0.7,
              }}
            >
              Palabras
            </p>

            <strong
              style={{
                fontSize: "clamp(28px, 7vw, 34px)",
              }}
            >
              {wordCount}
            </strong>
          </div>

          <div
            style={{
              minWidth: "110px",
            }}
          >
            <p
              style={{
                margin: "0 0 8px",
                fontSize: "clamp(14px, 3vw, 18px)",
                opacity: 0.7,
              }}
            >
              Puntaje final
            </p>

            <strong
              style={{
                fontSize: "clamp(28px, 7vw, 34px)",
              }}
            >
              {finalScore}
            </strong>
          </div>
        </div>

        <div
          style={{
            width: "100%",
            marginBottom: "clamp(24px, 5vw, 32px)",
            textAlign: "left",
          }}
        >
          <h2
            style={{
              margin: "0 0 14px",
              fontSize: "clamp(17px, 4vw, 20px)",
            }}
          >
            Cadena conseguida
          </h2>

          <div
            className="leaderboard-scroll"
            style={{
              width: "100%",
              minHeight: "75px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "clamp(12px, 3vw, 16px)",
              overflowX: "auto",
              overflowY: "hidden",
              border: "1px solid #273449",
              borderRadius: "16px",
              backgroundColor: "#101d31",
              boxSizing: "border-box",
            }}
          >
            {words.length === 0 ? (
              <p
                style={{
                  width: "100%",
                  margin: 0,
                  textAlign: "center",
                  fontStyle: "italic",
                  fontSize: "clamp(13px, 3vw, 16px)",
                  opacity: 0.6,
                }}
              >
                No se ingresaron palabras válidas.
              </p>
            ) : (
              words.map((word, index) => (
                <div
                  key={word}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      padding:
                        "clamp(8px, 2vw, 10px) clamp(12px, 3vw, 16px)",
                      borderRadius: "12px",
                      backgroundColor: "#1e2c42",
                      fontSize: "clamp(14px, 3vw, 17px)",
                    }}
                  >
                    {word}
                  </span>

                  {index < words.length - 1 && (
                    <span
                      aria-hidden="true"
                      style={{
                        opacity: 0.55,
                        fontSize: "clamp(16px, 4vw, 20px)",
                      }}
                    >
                      →
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleSave();
          }}
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <label
            htmlFor="player-name"
            style={{
              fontWeight: "bold",
              fontSize: "clamp(16px, 4vw, 18px)",
            }}
          >
            Ingresá tu nombre
          </label>

          <input
            id="player-name"
            type="text"
            value={name}
            maxLength={10}
            autoFocus
            autoComplete="off"
            placeholder="Tu nombre"
            onChange={(event) => setName(event.target.value)}
            style={{
              width: "min(100%, 350px)",
              minHeight: "46px",
              padding: "0 16px",
              border: "1px solid #46556c",
              borderRadius: "10px",
              backgroundColor: "#20293a",
              color: "white",
              fontSize: "clamp(15px, 3vw, 17px)",
              textAlign: "center",
              boxSizing: "border-box",
            }}
          />

          <small
            style={{
              fontSize: "clamp(12px, 3vw, 14px)",
              opacity: 0.6,
            }}
          >
            Máximo 10 caracteres
          </small>

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "12px",
            }}
          >
            <button
              type="submit"
              disabled={!canSave}
              style={{
                width: "min(100%, 240px)",
                minHeight: "46px",
                padding: "12px 18px",
                border: "none",
                borderRadius: "10px",
                backgroundColor: canSave ? "#5547e8" : "#4b5563",
                color: "white",
                fontSize: "clamp(14px, 3vw, 16px)",
                cursor: canSave ? "pointer" : "not-allowed",
              }}
            >
              Guardar y jugar de nuevo
            </button>

            <button
              type="button"
              onClick={onRestart}
              style={{
                width: "min(100%, 200px)",
                minHeight: "46px",
                padding: "12px 18px",
                border: "1px solid #46556c",
                borderRadius: "10px",
                backgroundColor: "transparent",
                color: "white",
                fontSize: "clamp(14px, 3vw, 16px)",
                cursor: "pointer",
              }}
            >
              Jugar sin guardar
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default GameOverScreen;