type FeedbackMessageProps = {
  message?: string;
  type: "error" | "success" | "info";
};

function FeedbackMessage({ message, type }: FeedbackMessageProps) {
  if (!message) return null;

  return <p >{message}</p>;
}

export default FeedbackMessage;
