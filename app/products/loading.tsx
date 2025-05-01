import React from "react";

export default function Loading() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-7xl mx-auto">
        <div className="h-10 w-48 bg-surface/80 rounded-lg animate-pulse mb-8"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="w-full">
              <div className="flex flex-col md:flex-row items-start gap-4 bg-surface/95 p-4 md:p-6 rounded-xl border border-primary/10">
                <div className="w-full md:w-48 aspect-square bg-surface/80 rounded-lg animate-pulse"></div>

                <div className="flex-1 w-full space-y-4">
                  <div className="space-y-2">
                    <div className="h-7 w-3/4 bg-surface/80 rounded-lg animate-pulse"></div>
                    <div className="h-6 w-1/2 bg-surface/80 rounded-lg animate-pulse"></div>
                  </div>

                  <div className="flex flex-col md:flex-row justify-between gap-4 pt-4">
                    <div className="space-y-2">
                      <div className="h-6 w-32 bg-surface/80 rounded-lg animate-pulse"></div>
                      <div className="h-8 w-40 bg-surface/80 rounded-lg animate-pulse"></div>
                    </div>
                    <div className="h-12 w-full md:w-40 bg-surface/80 rounded-lg animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
