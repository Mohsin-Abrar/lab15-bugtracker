export default function ErrorBox({ error, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <span>{error.message}</span>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>Retry</button>
      )}
    </div>
  );
}
