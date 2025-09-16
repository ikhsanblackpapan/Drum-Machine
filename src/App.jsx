import { useState, useEffect } from "react";
import "./App.css";

function DrumPad({ clip, playSound, activeKey }) {
  return (
    <div
      id={clip.sound}
      className={`drum-pad ${activeKey === clip.key ? "active" : ""}`}
      onClick={() => playSound(clip.key, clip.sound)}
    >
      {clip.key}
      <audio id={clip.key} className="clip" src={clip.url}></audio>
    </div>
  );
}

function App() {
  const audioClips = [
    { key: "Q", sound: "Heater 1", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3" },
    { key: "W", sound: "Heater 2", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3" },
    { key: "E", sound: "Heater 3", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3" },
    { key: "A", sound: "Heater 4", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3" },
    { key: "S", sound: "Clap", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3" },
    { key: "D", sound: "Open-HH", url: "https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3" },
    { key: "Z", sound: "Kick-n'-Hat", url: "https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3" },
    { key: "X", sound: "Kick", url: "https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3" },
    { key: "C", sound: "Closed-HH", url: "https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3" },
  ];

  const [display, setDisplay] = useState("");
  const [activeKey, setActiveKey] = useState("");

  const playSound = (key, sound) => {
    const audio = document.getElementById(key);
    if (audio) {
      audio.currentTime = 0;
      audio.play();
    }
    setDisplay(sound);
    setActiveKey(key);
    setTimeout(() => setActiveKey(""), 200); // reset setelah 200ms
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      const clip = audioClips.find(
        (clip) => clip.key === e.key.toUpperCase()
      );
      if (clip) {
        playSound(clip.key, clip.sound);
      }
    };
    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, []);

  return (
    <div id="drum-machine">
      <div className="pads">
        {audioClips.map((clip) => (
          <DrumPad
            key={clip.key}
            clip={clip}
            playSound={playSound}
            activeKey={activeKey}
          />
        ))}
      </div>
      <div id="display">{display}</div>
    </div>
  );
}

export default App;
