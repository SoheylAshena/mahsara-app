import { Feature } from "@/types";
import Link from "next/link";
import React from "react";

interface FeatureCardProps {
  feature: Feature;
}

const FatureCard: React.FC<FeatureCardProps> = ({ feature }) => {
  return (
    <Link href={feature.path} className="bg-card rounded-xl p-6 shadow-lg">
      <div className="mb-4 flex items-center justify-center">
        <div className="bg-primary/10 text-primary rounded-full p-3">
          <feature.icon size={24} />
        </div>
      </div>
      <div className="text-center">
        <h3 className="text-text group-hover:text-primary mb-3 text-xl font-bold transition-colors">{feature.title}</h3>
        <p className="text-text-light text-sm">{feature.description}</p>
      </div>
    </Link>
  );
};

export default FatureCard;
