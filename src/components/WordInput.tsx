import { useEffect, useState } from "react";

type WordInputProps = {
  onSubmit: (word: string) => void;
  disabled?: boolean;
  loading?: boolean;
  requiredLetter?: string;
};

function WordInput({
  onSubmit,
  disabled = false,
  loading = false,
  requiredLetter = "",
}: WordInputProps) {
  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(requiredLetter);
  }, [requiredLetter]);

  const isDisabled = disabled || loading;

  const submitWord = () => {
    const word = value.trim().toLowerCase();

    if (!word) return;

    onSubmit(word);

    // Mantiene la letra requerida mientras se espera la respuesta.
    setValue(requiredLetter);
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submitWord();
      }}
      style={{
        width: "min(100%, 320px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
      }}
      aria-busy={loading}
    >
      <input
        type="text"
        value={value}
        maxLength={30}
        autoComplete="off"
        onChange={(event) => setValue(event.target.value)}
        disabled={isDisabled}
        placeholder={
          disabled
            ? "La partida terminó"
            : loading
              ? "Validando palabra..."
              : "Ingresá una palabra"
        }
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: "clamp(9px, 2vw, 12px)",
          fontSize: "clamp(14px, 3vw, 16px)",
          borderRadius: "8px",
        }}
      />

      <button
        type="submit"
        disabled={isDisabled}
        style={{
          width: "min(100%, 150px)",
          padding: "clamp(7px, 2vw, 10px)",
          border: "none",
          borderRadius: "8px",
          backgroundColor: isDisabled ? "#4b5563" : "#4f46e5",
          color: "#fff",
          fontSize: "clamp(15px, 3vw, 18px)",
          cursor: isDisabled ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Validando..." : "Enviar"}
      </button>
    </form>
  );
}

export default WordInput;