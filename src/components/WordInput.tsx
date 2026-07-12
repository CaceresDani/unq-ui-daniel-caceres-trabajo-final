import { SubmitEvent, useState } from "react"; // 1. Importamos SubmitEvent

type WordInputProps = {
  onSubmit: (word: string) => void;
  disabled?: boolean;
};

function WordInput({
  onSubmit,
  disabled = false,
}: WordInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (
    event: SubmitEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const word = value.trim().toLowerCase();

    if (!word) return;

    onSubmit(word);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        autoFocus
        maxLength={30}
        placeholder={
          disabled
            ? "La partida terminó"
            : "Ingresá una palabra"
        }
        value={value}
        onChange={(event) =>
          setValue(event.target.value)
        }
        disabled={disabled}
      />

      <button
        type="submit"
        disabled={disabled}
      >
        Enviar
      </button>
    </form>
  );
}

export default WordInput;