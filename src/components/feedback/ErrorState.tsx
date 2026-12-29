type Props = {
  message?: string;
  onRetry?: () => void;
};

export default function ErrorState({
  message = "Couldn't load Data. Please try again.",
  onRetry,
}: Props) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center">
      <p>{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground cursor-pointer transition-opacity hover:opacity-95"
        >
          Try again
        </button>
      )}
    </div>
  );
}
