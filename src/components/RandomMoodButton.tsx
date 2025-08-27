

export default function RandomMoodButton({ onClick }: { onClick: any }) {
  return (
    <button className="mood-btn random" onClick={onClick}>
      Random Mood
    </button>
  );
}
