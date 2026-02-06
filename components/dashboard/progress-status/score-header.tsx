export const ScoreHeader = ({
  title,
  score,
}: {
  title: string;
  score: string;
}) => {
  return (
    <div className="bg-[#1D3557] text-white rounded-xl text-center p-2">
      <div className="text-xs font-medium">{title}</div>
      <div className="text-lg font-bold mt-1 bg-[#FFFFFF1A] rounded-xl">
        {score}
      </div>
    </div>
  );
};
