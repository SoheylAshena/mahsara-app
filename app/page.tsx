// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <div className="relative max-w-md w-full bg-[var(--color-surface)]/90 rounded-2xl shadow-2xl p-8 text-center border border-[var(--color-accent-1)]/20 backdrop-blur-sm hover:scale-[1.02] transition-transform duration-500">
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="text-4xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] w-16 h-16 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
            👗
          </div>
        </div>

        <h1 className="text-4xl font-bold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] bg-clip-text text-transparent mt-6 mb-2">
          مهسارا
        </h1>
        <p className="text-[var(--color-text-light)] mb-8">
          بوتیک لباس زنانه مهسارا
        </p>

        <div className="flex flex-col gap-4">
          <Link
            href="/products"
            className="transform transition-all duration-300 hover:scale-105"
          >
            <div className="btn-primary group">
              <span className="flex items-center justify-center gap-2">
                محصولات
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  👚
                </span>
              </span>
            </div>
          </Link>

          <Link
            href="/sales"
            className="transform transition-all duration-300 hover:scale-105"
          >
            <div className="btn-secondary group">
              <span className="flex items-center justify-center gap-2">
                فاکتورهای فروش
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  📋
                </span>
              </span>
            </div>
          </Link>
        </div>

        <div className="mt-12 space-y-2">
          <p className="text-sm text-[var(--color-text-light)]">
            سبک . ظریف . منحصر به فرد
          </p>
          <div className="flex justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[var(--color-primary)]"></div>
            <div className="w-2 h-2 rounded-full bg-[var(--color-secondary)]"></div>
            <div className="w-2 h-2 rounded-full bg-[var(--color-primary)]"></div>
          </div>
        </div>
      </div>
    </main>
  );
}
