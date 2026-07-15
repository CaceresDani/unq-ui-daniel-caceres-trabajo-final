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
    setValue(requiredLetter);
  };

  return (
    <form
      className="word-input"
      onSubmit={(event) => {
        event.preventDefault();
        submitWord();
      }}
      aria-busy={loading}
    >
      <input
        className="word-input__field"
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
      />

      <button
        className="word-input__button"
        type="submit"
        disabled={isDisabled}
      >
        {loading ? "Validando..." : "Enviar"}
      </button>
    </form>
  );
}

export default WordInput;