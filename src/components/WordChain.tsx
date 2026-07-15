import { useEffect, useRef } from "react";

type WordChainProps = {
  words: string[];
};

function WordChain({ words }: WordChainProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    container.scrollTo({
      left: container.scrollWidth,
      behavior: "smooth",
    });
  }, [words]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "min(100%, 390px)",
        maxWidth: "calc(100vw - 32px)",
        minHeight: "82px",
        margin: "clamp(20px, 5vw, 40px) auto",
        padding: "clamp(12px, 3vw, 20px)",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        border: "1px solid #2e303a",
        borderRadius: "20px",
        backgroundColor: "#111827",
        overflowX: "auto",
        overflowY: "hidden",
      }}
    >
      {words.length === 0 ? (
        <p
          style={{
            width: "100%",
            margin: 0,
            textAlign: "center",
            fontStyle: "italic",
            fontSize: "clamp(14px, 3vw, 18px)",
            opacity: 0.6,
          }}
        >
          Aún no hay palabras...
        </p>
      ) : (
        words.map((word) => (
          <span
            key={word}
            style={{
              flexShrink: 0,
              padding: "clamp(8px, 2vw, 10px) clamp(12px, 3vw, 16px)",
              borderRadius: "12px",
              backgroundColor: "#1f2937",
              fontSize: "clamp(14px, 3vw, 18px)",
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
