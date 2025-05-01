// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <div className="relative max-w-md w-full bg-[var(--color-surface)] rounded-2xl shadow-2xl p-8 text-center border border-[var(--color-accent-1)]/20 backdrop-blur-sm">
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
          <div className="text-4xl bg-[var(--color-primary)] w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
            👗
          </div>
        </div>
        <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-4 mb-2">
          مهسارا
        </h1>
        <p className="text-[var(--color-text-light)] mb-8">
          بوتیک لباس زنانه مهسارا
        </p>
        <div className="flex flex-col gap-4">
          <Link href="/products">
            <div className="btn-primary group">
              <span className="flex items-center justify-center gap-2">
                محصولات
                <span className="group-hover:translate-x-1 transition-transform">
                  👚
                </span>
              </span>
            </div>
          </Link>
          <Link href="/sales">
            <div className="btn-secondary group">
              <span className="flex items-center justify-center gap-2">
                فاکتورهای فروش
                <span className="group-hover:translate-x-1 transition-transform">
                  📋
                </span>
              </span>
            </div>
          </Link>
        </div>
        <div className="mt-8 text-sm text-[var(--color-text-light)]">
          <p>سبک . ظریف . منحصر به فرد</p>
        </div>
      </div>
    </main>
  );
}
