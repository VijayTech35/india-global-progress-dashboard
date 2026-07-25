export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-2 border-horizon/40" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-saffron animate-spin" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-saffron/40 animate-pulse" />
          <span className="h-1 w-1 rounded-full bg-saffron/60 animate-pulse [animation-delay:0.15s]" />
          <span className="h-1 w-1 rounded-full bg-saffron/80 animate-pulse [animation-delay:0.3s]" />
        </div>
      </div>
    </div>
  );
}
