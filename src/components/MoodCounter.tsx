import type { Counter } from "../typs";


type MoodCounterProps = {
    counter: Counter;
};

export default function MoodCounter({ counter }: MoodCounterProps) {
    if (counter.Angry == 10) {
        alert("Too many angry moods! Take a deep breath and relax.");
    }
    
    return (
        <div className="mood-counter">
            <h3>Mood Counts:</h3>
            <p>
                😀 Happy: {counter.Happy} | 😢 Sad: {counter.Sad} | 😡 Angry: {counter.Angry}
            </p>
        </div>
    );
}
