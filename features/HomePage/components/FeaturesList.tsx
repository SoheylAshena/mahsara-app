import { features } from "../../../constants/features";
import FeatureCard from "./FatureCard";

const FeaturesList = () => {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {features.map((feature, index) => (
        <FeatureCard key={index} feature={feature} />
      ))}
    </div>
  );
};

export default FeaturesList;
