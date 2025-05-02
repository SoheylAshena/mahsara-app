// SaleCardSkeleton.tsx
export default function SaleCardSkeleton() {
  return (
    <div className="animate-pulse bg-[var(--color-surface)] rounded-2xl p-6 shadow-lg border border-[var(--color-accent-1)]">
      <div className="flex items-center justify-between mb-4">
        <div className="h-7 bg-[var(--color-accent-1)] rounded-lg w-48"></div>
        <div className="h-6 bg-[var(--color-accent-1)] rounded-full w-32"></div>
      </div>

      <div className="space-y-4">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="flex items-center gap-4 border-t border-[var(--color-accent-1)] pt-4 first:border-t-0 first:pt-0"
          >
            <div className="w-16 h-16 rounded-lg bg-[var(--color-accent-1)]"></div>
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-[var(--color-accent-1)] rounded-lg w-3/4"></div>
              <div className="flex gap-2">
                <div className="h-5 bg-[var(--color-accent-2)] rounded-full w-20"></div>
                <div className="h-5 bg-[var(--color-accent-2)] rounded-full w-24"></div>
              </div>
              <div className="h-5 bg-[var(--color-accent-1)] rounded-lg w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
