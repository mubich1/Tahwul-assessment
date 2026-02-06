import { CategoryCard } from "./category-card";
import { Status } from "./progress-constants";
import { ScoreHeader } from "./score-header";

export const ScoreColumn = ({
  title,
  score,
  categories,
}: {
  title: string;
  score: string;
  categories: {
    title: string;
    items: { value: number; status: Status }[];
  }[];
}) => {
  return (
    <div className="w-24  ">
      <ScoreHeader title={title} score={score} />

      {categories.map((cat, idx) => (
        <CategoryCard key={idx} {...cat} />
      ))}
    </div>
  );
};
