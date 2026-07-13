type FeedbackMessageProps = {
  message?: string;
  type: "error" | "success" | "info";
};

function FeedbackMessage({ message, type }: FeedbackMessageProps) {
  if (!message) return null;

  return <p className={`feedback feedback--${type}`}>{message}</p>;
}

export default FeedbackMessage;
