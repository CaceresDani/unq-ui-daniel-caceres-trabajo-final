import React, { useEffect, useRef } from "react";

type WordChainProps = {
  words: string[];
};

function WordChain({ words }: WordChainProps) {
  const lastWordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lastWordRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "end",
    });
  }, [words]);

  return (
    <div
      ref={lastWordRef}
      style={{
        width: "350px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #2e303a",
        borderRadius: "20px",
        backgroundColor: "#111827",
        overflowX: "auto",
        whiteSpace: "nowrap",
      }}
    >
      {words.length === 0 ? (
        <p style={{ fontStyle: "italic", opacity: 0.6 }}>
          Aún no hay palabras...
        </p>
      ) : (
        words.map((word, index) => (
          <span
            key={word}
            ref={index === words.length - 1 ? lastWordRef : null}
            style={{
              display: "inline-block",
              padding: "10px 16px",
              marginRight: "10px",
              borderRadius: "12px",
              backgroundColor: "#1f2937",
            }}
          >
            {word}
          </span>
        ))
      )}
    </div>
  );
}

export default WordChain;
