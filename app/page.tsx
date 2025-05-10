// app/page.tsx
import Link from "next/link";
import { useApp } from "@/Hooks/pages/app/useApp";

export default function HomePage() {
  const { features } = useApp();

  return (
    <main className="bg-background w-full p-5">
      {/* Features Section */}

      <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <Link key={index} href={feature.path} className="card p-5">
            <div className={`text-text mb-4 rounded-md text-center`}>
              <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
            </div>

            <p className="text-text-light text-center">{feature.description}</p>
            <div className="text-primary mt-auto flex items-center font-medium"></div>
          </Link>
        ))}
      </div>
    </main>
  );
}
