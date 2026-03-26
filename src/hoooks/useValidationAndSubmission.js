import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { errorActions, noticeActions, wordsActions } from "../store";
import { saveUserWords } from "../services/localStorage";

const useValidationAndSubmission = () => {
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);
  const words = useSelector((state) => state.words.words);
  const userEmail = useSelector((state) => state.user.email);
  const dispatchFn = useDispatch();

  const validate = async (wordData) => {
    setIsSubmitLoading(true);

    if (!userEmail) {
      dispatchFn(errorActions.addError("Сначала войдите в аккаунт"));
      setIsSubmitLoading(false);
      return false;
    }

    const preparedWord = {
      ...wordData,
      id: wordData.id.trim().toLowerCase(),
      word: wordData.word.trim(),
      translation: wordData.translation.trim(),
    };

    const existingWord = words.find((word) => word.id === preparedWord.id);

    if (existingWord) {
      dispatchFn(errorActions.addError("Такое слово уже существует"));
      setIsSubmitLoading(false);
      return false;
    }

    try {
      const updatedWords = [...words, preparedWord];
      saveUserWords(userEmail, updatedWords);
      dispatchFn(wordsActions.addNewWord(preparedWord));
      dispatchFn(noticeActions.addNotice("Слово успешно добавлено"));
      return true;
    } catch (error) {
      dispatchFn(errorActions.addError("Не удалось добавить слово"));
      return false;
    } finally {
      setIsSubmitLoading(false);
    }
  };

  return { validate, isSubmitLoading };
};

export default useValidationAndSubmission;
