import type { TypeMood } from "../typs";

type MoodButtonProps = {
    mood: TypeMood;
    onClick: any;
   
};

export default function MoodButton({ mood, onClick }: MoodButtonProps) {
  return (
    <button className="mood-btn" onClick={onClick}>
      {mood.emoji} {mood.name}
    </button>
  );
}
