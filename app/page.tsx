// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <div className=" max-w-md w-full bg-surface/90 rounded-2xl shadow-2xl p-8 text-center border border-accent-1/20  hover:scale-[1.02] transition-transform duration-500">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-color-secondary bg-clip-text text-transparent mt-6 mb-2">
          مهسارا
        </h1>
        <p className="text-text-light mb-8">بوتیک لباس زنانه مهسارا</p>

        <div className="flex flex-col gap-4">
          <Link
            href="/products"
            className="transform transition-all duration-300 hover:scale-105"
          >
            <div className="btn-primary group">
              <span className="flex items-center justify-center gap-2">
                لباسامون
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
                فاکتورامون!
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  📋
                </span>
              </span>
            </div>
          </Link>
        </div>

        <div className="mt-12 space-y-2">
          <p className="text-sm text-text-light">سبک . ظریف . منحصر به فرد</p>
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
