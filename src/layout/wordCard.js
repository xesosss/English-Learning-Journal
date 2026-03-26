import { Fragment, useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./styles/wordCard.module.css";
import useTranslate from "../hoooks/useTranslate";
import useListen from "../hoooks/useListen";
import useValidationAndSubmission from "../hoooks/useValidationAndSubmission";
import Select from "./Select";
import LoadAnimation from "./loadAnimation";
import { errorActions } from "../store";
import randomWords from "../array";

const WordCard = () => {
  const [randomWord, setRandomWord] = useState("");
  const [category, setCategory] = useState("");
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [isRandomWordLoading, setIsRandomWordLoading] = useState(false);
  const { translatedWord, translateWord, isTranslateLoading } = useTranslate();
  const { listenWord, isListenLoading } = useListen();
  const { validate: saveWord, isSubmitLoading } = useValidationAndSubmission();
  const dispatchFn = useDispatch();

  const generateRandomWord = useCallback(async () => {
    try {
      setIsRandomWordLoading(true);

      const randomIndex = Math.floor(Math.random() * randomWords.length);
      const nextWord = randomWords[randomIndex];

      if (!nextWord) {
        throw new Error("EMPTY_RANDOM_WORD");
      }

      setRandomWord(nextWord);
      setShowCategoryDropdown(false);
      setCategory("");
      await translateWord(nextWord);
    } catch (error) {
      dispatchFn(errorActions.addError("Не удалось получить случайное слово"));
    } finally {
      setIsRandomWordLoading(false);
    }
  }, [dispatchFn, translateWord]);

  const saveWordHandler = async () => {
    if (!category) {
      dispatchFn(errorActions.addError("Пожалуйста, выберите категорию"));
      return;
    }

    const success = await saveWord({
      id: randomWord,
      word: randomWord,
      translation: translatedWord,
      category,
    });

    if (success) {
      setCategory("");
      setShowCategoryDropdown(false);
    }
  };

  useEffect(() => {
    generateRandomWord();
  }, [generateRandomWord]);

  return (
    <Fragment>
      <div className={styles.card}>
        <div>
          <button
            onClick={generateRandomWord}
            className={styles["button-top"]}
            disabled={isRandomWordLoading}
          >
            <LoadAnimation isLoading={isRandomWordLoading}>
              Случайное слово
            </LoadAnimation>
          </button>
        </div>
        <div className={styles["card-box"]}>
          <span className={styles.word}>
            <p>{randomWord}</p>
          </span>
          <span>
            {isTranslateLoading && (
              <LoadAnimation isLoading={isTranslateLoading} />
            )}
            <p className={styles.translation}>
              {translatedWord && !isTranslateLoading && translatedWord}
            </p>
          </span>
        </div>
        <div className={styles["button-box"]}>
          <button
            onClick={() => listenWord(translatedWord || randomWord)}
            className={styles["button-left"]}
            disabled={isListenLoading}
          >
            <LoadAnimation isLoading={isListenLoading}>
              Прослушать
            </LoadAnimation>
          </button>
          <button
            onClick={() => setShowCategoryDropdown(true)}
            className={styles["button-right"]}
          >
            Добавить
          </button>
        </div>
      </div>
      <div
        className={`${styles["category-dropdown"]} ${
          showCategoryDropdown ? styles.open : ""
        }`}
      >
        <Select
          id="category"
          name="category"
          value={category}
          required
          onChange={(event) => setCategory(event.target.value)}
          className={styles["category-dropdown-select"]}
        >
          <option value="" disabled>
            -- Выберите категорию --
          </option>
        </Select>
        <div className={styles["button-box"]}>
          <button onClick={saveWordHandler} disabled={isSubmitLoading}>
            <LoadAnimation isLoading={isSubmitLoading}>Сохранить</LoadAnimation>
          </button>
          <button
            onClick={() => {
              setShowCategoryDropdown(false);
              setCategory("");
            }}
          >
            Отмена
          </button>
        </div>
      </div>
    </Fragment>
  );
};

export default WordCard;
