import type { TypeMood } from "../typs";
import MoodButton from "./MoodButton";
import RandomMoodButton from "./RandomMoodButton";
import ResetButton from "./ResetButton";

type MoodButtonsProps = {
    moods: TypeMood[];
    onMoodClick: any;
    onReset: any;
    onRandom: any;
};

export default function MoodButtons({
    moods,
    onMoodClick,
    onReset,
    onRandom,
}: MoodButtonsProps) {
    return (
        <div className="mood-buttons">
            {moods.map((m) => (
                <MoodButton key={m.name} mood={m} onClick={() => onMoodClick(m)} />
            ))}
            <RandomMoodButton onClick={onRandom} />
            <ResetButton onClick={onReset} />
        </div>
    );
}
