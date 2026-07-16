interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({
  message = "Processing your voice...",
}: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-700 border-t-white" />

      <p className="text-sm text-zinc-400">{message}</p>
    </div>
  );
}
