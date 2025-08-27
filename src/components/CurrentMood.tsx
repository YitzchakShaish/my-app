import type { TypeMood } from "../typs";

type MoodProps = {
    mood: TypeMood
};
export default function CurrentMood({ mood }: MoodProps) {
  return (
    <div className="current-mood">
      <h2>Current Mood: {mood.emoji} {mood.name}</h2>
    </div>
  );
}
