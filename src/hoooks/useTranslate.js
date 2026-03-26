import { useCallback, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { errorActions } from "../store";

const useTranslate = () => {
  const [translatedWord, setTranslatedWord] = useState("");
  const [isTranslateLoading, setIsTranslateLoading] = useState(false);
  const dispatchFn = useDispatch();

  const translateWord = useCallback(
    async (wordForTranslation = "") => {
      const trimmedWord = wordForTranslation.trim();

      setIsTranslateLoading(true);

      if (!trimmedWord) {
        setTranslatedWord("");
        setIsTranslateLoading(false);
        return "";
      }

      try {
        const response = await axios.get(
          "https://api.mymemory.translated.net/get",
          {
            params: {
              q: trimmedWord,
              langpair: "ru|en",
            },
          },
        );

        const translatedText = response.data?.responseData?.translatedText?.trim();

        if (!translatedText) {
          throw new Error("EMPTY_TRANSLATION");
        }

        setTranslatedWord(translatedText);
        return translatedText;
      } catch (error) {
        setTranslatedWord("");
        dispatchFn(errorActions.addError("Не удалось перевести слово"));
        return "";
      } finally {
        setIsTranslateLoading(false);
      }
    },
    [dispatchFn],
  );

  return { translatedWord, translateWord, isTranslateLoading };
};

export default useTranslate;
