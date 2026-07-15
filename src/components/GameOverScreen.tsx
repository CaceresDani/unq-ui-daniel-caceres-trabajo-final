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

  const handleSave = () => {
    const normalizedName = name.trim().toUpperCase();

    if (!normalizedName) return;

    onSave(normalizedName);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "760px",
          padding: "40px",
          border: "1px solid #273449",
          borderRadius: "24px",
          backgroundColor: "#081a32",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
          textAlign: "center",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            margin: "0 0 12px",
            fontSize: "42px",
          }}
        >
          ¡Partida finalizada!
        </h1>

        <p
          style={{
            marginBottom: "30px",
            opacity: 0.7,
          }}
        >
          Se terminó el tiempo
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "60px",
            marginBottom: "32px",
          }}
        >
          <div>
            <p style={{ marginBottom: "8px", opacity: 0.7 }}>
              Palabras
            </p>

            <strong style={{ fontSize: "34px" }}>
              {wordCount}
            </strong>
          </div>

          <div>
            <p style={{ marginBottom: "8px", opacity: 0.7 }}>
              Puntaje final
            </p>

            <strong style={{ fontSize: "34px" }}>
              {finalScore}
            </strong>
          </div>
        </div>

        <div
          style={{
            marginBottom: "32px",
            textAlign: "left",
          }}
        >
          <h2
            style={{
              marginBottom: "14px",
              fontSize: "20px",
            }}
          >
            Cadena conseguida
          </h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              minHeight: "75px",
              padding: "16px",
              overflowX: "auto",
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
                  textAlign: "center",
                  fontStyle: "italic",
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
                      padding: "10px 16px",
                      borderRadius: "12px",
                      backgroundColor: "#1e2c42",
                    }}
                  >
                    {word}
                  </span>

                  {index < words.length - 1 && (
                    <span
                      style={{
                        opacity: 0.55,
                        fontSize: "20px",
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
              fontSize: "18px",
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
            placeholder="Tu nombre"
            onChange={(event) => setName(event.target.value)}
            style={{
              width: "100%",
              maxWidth: "350px",
              height: "48px",
              padding: "0 16px",
              border: "1px solid #46556c",
              borderRadius: "10px",
              backgroundColor: "#20293a",
              color: "white",
              fontSize: "17px",
              textAlign: "center",
              boxSizing: "border-box",
            }}
          />

          <small style={{ opacity: 0.6 }}>
            Máximo 10 caracteres
          </small>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              flexWrap: "wrap",
              marginTop: "12px",
            }}
          >
            <button
              type="submit"
              disabled={!name.trim()}
              style={{
                minWidth: "220px",
                padding: "13px 20px",
                border: "none",
                borderRadius: "10px",
                backgroundColor: name.trim()
                  ? "#5547e8"
                  : "#4b5563",
                color: "white",
                fontSize: "16px",
                cursor: name.trim()
                  ? "pointer"
                  : "not-allowed",
              }}
            >
              Guardar y jugar de nuevo
            </button>

            <button
              type="button"
              onClick={onRestart}
              style={{
                minWidth: "170px",
                padding: "13px 20px",
                border: "1px solid #46556c",
                borderRadius: "10px",
                backgroundColor: "transparent",
                color: "white",
                fontSize: "16px",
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