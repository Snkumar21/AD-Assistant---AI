import { useEffect, useState } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

function VoiceButton() {

  const [activated, setActivated] = useState(false);

  const {
    transcript,
    listening,
    resetTranscript,
  } = useSpeechRecognition();

  // AI Voice Reply
  const speakText = (text) => {

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-IN";
    speech.volume = 1;
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
  };

  // Start Listening Automatically
  useEffect(() => {

    SpeechRecognition.startListening({
      continuous: true,
      language: "en-IN",
    });

  }, []);

  // Wake Word Detection
  useEffect(() => {

    const wakeWords = [
      "hey ad",
      "hello ad",
      "ad wake up",
      "good morning",
      "good evening",
      "good afternoon",
      "ad it's the time",
      "wake up ad",
      "hi ad",
      "ad are you there",
    ];

    const replies = [
      "Yes Nitish, I am listening.",
      "Hello Nitish, how can I help you?",
      "AD activated successfully.",
      "I am here for you Nitish.",
      "Tell me your command.",
      "Good to hear your voice Nitish.",
    ];

    const lowerText = transcript.toLowerCase().trim();

    const matched = wakeWords.some((word) =>
      lowerText.includes(word.toLowerCase())
    );

    if (matched && !activated) {
      let deactivationTimer;

      const activationTimer = window.setTimeout(() => {
        setActivated(true);

        // Random AI Reply
        const randomReply = replies[Math.floor(Math.random() * replies.length)];

        speakText(randomReply);

        console.log("AD Activated");

        resetTranscript();

        // Auto deactivate after 10 sec
        deactivationTimer = window.setTimeout(() => {
          setActivated(false);
        }, 10000);
      }, 0);

      return () => {
        clearTimeout(activationTimer);
        clearTimeout(deactivationTimer);
      };
    }

  }, [transcript, activated, resetTranscript]);

  return (
    <div className="voice-section">

      <div className="status-box">

        <h2>
          {activated
            ? "🟢 AD Activated"
            : "🔴 Waiting for Wake Word"}
        </h2>

        <p>
          Say:
          <strong> "Hey AD"</strong>
        </p>

      </div>

      <div className="transcript-box">

        <h3>Listening:</h3>

        <p>{transcript}</p>

        <span>
          {listening
            ? "🎤 Listening..."
            : "Microphone Stopped"}
        </span>

      </div>

    </div>
  );
}

export default VoiceButton;