import FeatureItem from "./FeatureItem";
import featuresData from "../data/featuresData";

function Features() {
  return (
    <section className="features">
      <h2 className="sr-only">Features</h2>
      {featuresData.map((feature) => (
        <FeatureItem
          key={feature.id}
          icon={feature.icon}
          title={feature.title}
          text={feature.text}
        />
      ))}
    </section>
  );
}

export default Features;
