import type { TypeMood } from "../typs";

export default function MoodHistory({ history }: { history: TypeMood[] }) {
  return (
    <div className="mood-history">
      <h3>Previous Moods:</h3>
      <ul>
        {history.map((mood, index) => (
          <li key={index}>{mood.emoji} {mood.name}</li>
        ))}
      </ul>
    </div>
  );
}
