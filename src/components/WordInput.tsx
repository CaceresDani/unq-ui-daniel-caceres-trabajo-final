import { SubmitEvent, useState, useEffect } from "react";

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

  const handleSubmit = (
    event: SubmitEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const word = value.trim().toLowerCase();

    if (!word) return;

    onSubmit(word);
    setValue(requiredLetter);
  };

  return (
    <form onSubmit={handleSubmit}
      style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}>
      <input style={{
              width: "300px",
              padding: "10px",
              fontSize: "15px",
              borderRadius: "8px",
            }}
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        disabled={disabled || loading}
        placeholder={
          disabled
            ? "La partida terminó"
            : loading
            ? "Validando palabra..."
            : "Ingresá una palabra"
        }
      />

      <button
        type="submit"
        style={{
          width: "150px",
          borderRadius: "8px",
          backgroundColor: "#4f46e5",
          color: "#fff",
          border: "none",
          padding: "7px",
          fontSize: "18px",
          margin: "0 auto",
        }}
        disabled={disabled}
      >
        Enviar
      </button>
    </form>
  );
}

export default WordInput;