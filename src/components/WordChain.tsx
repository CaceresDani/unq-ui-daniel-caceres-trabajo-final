type WordChainProps = {
  words: string[];
};

function WordChain({ words }: WordChainProps) {
  return (
    <ul className="word-chain">
      {words.map((word, index) => (
        <li
          key={word}
          className={
            index === words.length - 1
              ? "word-chain__last"
              : ""
          }
        >
          {word}
        </li>
      ))}
    </ul>
  );
}

export default WordChain;
