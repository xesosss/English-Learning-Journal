import { useState } from "react";
import { useDispatch } from "react-redux";
import { errorActions } from "../store";

const useListen = () => {
  const [isListenLoading, setIsListenLoading] = useState(false);
  const dispatchFn = useDispatch();

  const listenWord = (text = "") => {
    const normalizedText = text.trim();

    if (!normalizedText) {
      dispatchFn(
        errorActions.addError("Сначала выберите слово для озвучки"),
      );
      return;
    }

    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      typeof SpeechSynthesisUtterance === "undefined"
    ) {
      dispatchFn(errorActions.addError("Ваш браузер не поддерживает озвучку"));
      return;
    }

    try {
      setIsListenLoading(true);
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(normalizedText);
      const englishVoice = window.speechSynthesis
        .getVoices()
        .find((voice) => voice.lang.toLowerCase().startsWith("en"));

      utterance.lang = englishVoice?.lang || "en-US";
      utterance.rate = 0.9;

      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      utterance.onend = () => {
        setIsListenLoading(false);
      };

      utterance.onerror = () => {
        setIsListenLoading(false);
        dispatchFn(errorActions.addError("Не удалось воспроизвести слово"));
      };

      window.speechSynthesis.speak(utterance);
    } catch (error) {
      setIsListenLoading(false);
      dispatchFn(errorActions.addError("Не удалось воспроизвести слово"));
    }
  };

  return { listenWord, isListenLoading };
};

export default useListen;
