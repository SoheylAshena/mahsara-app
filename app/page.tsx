import Link from "next/link";
import { features } from "@/Constants/features";

export default function HomePage() {
  return (
    <main className="from-background to-background/95 min-h-screen w-full bg-gradient-to-b p-5">
      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-text mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">مهسارا</h1>
        <p className="text-text-light mx-auto max-w-2xl text-lg">یک سامانه مدیریت کسب و کار برای مهسارا</p>
      </div>

      {/* Features Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link
                key={index}
                href={feature.path}
                className="group bg-card hover:bg-card/90 relative overflow-hidden rounded-xl p-6 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                <div className="mb-4 flex items-center justify-center">
                  <div className="bg-primary/10 text-primary group-hover:bg-primary/20 rounded-full p-3 transition-colors">
                    <Icon size={24} />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-text group-hover:text-primary mb-3 text-xl font-bold transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-text-light text-sm">{feature.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
