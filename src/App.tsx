import { useState } from "react";
import MoodButtons from "./components/MoodButtons";
import MoodHistory from "./components/MoodHistory";
import MoodCounter from "./components/MoodCounter";
import CurrentMood from "./components/CurrentMood";
import "./App.css"
import type { Counter, TypeMood } from "./typs";



const moods: TypeMood[] = [
  { name: "Neutral", emoji: "😐" },
  { name: "Happy", emoji: "😀" },
  { name: "Sad", emoji: "😢" },
  { name: "Angry", emoji: "😡" },
];



export default function App() {
  const [currentMood, setCurrentMood] = useState<TypeMood>(moods[0]);
  const [history, setHistory] = useState<TypeMood[]>([]);
  const [counter, setCounter] = useState<Counter>({
    Neutral: 1,
    Happy: 0,
    Sad: 0,
    Angry: 0,
  });

  const updateMood = (mood: TypeMood) => {
    setHistory((prev) => [currentMood, ...prev].slice(0, 3)); 
    setCurrentMood(mood);
    setCounter((prev) => ({
      ...prev,
      [mood.name]: prev[mood.name as keyof Counter] + 1,
    }));
  };

  const resetMood = () => {
    setCurrentMood(moods[0]);
    setHistory([]);
  };

  const randomMood = () => {
    const random = moods[Math.floor(Math.random() * moods.length)];
    updateMood(random);
  };

  return (
    <div className="app-container">
      <h1>📋 Mood Selector App</h1>
      <CurrentMood mood={currentMood} />
      <MoodButtons
        moods={moods.slice(1)} 
        onMoodClick={updateMood}
        onReset={resetMood}
        onRandom={randomMood}
      />
      <MoodHistory history={history} />
      <MoodCounter counter={counter} />
    </div>
  );
}
