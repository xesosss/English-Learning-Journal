import styles from "./styles/filter.module.css";
import { useDispatch, useSelector } from "react-redux";
import Select from "../../layout/Select";
import useListen from "../../hoooks/useListen";
import { errorActions, noticeActions, wordsActions } from "../../store";
import { saveUserWords } from "../../services/localStorage";

const Filter = ({ category }) => {
  const words = useSelector((state) => state.words.filteredWords);
  const allWords = useSelector((state) => state.words.words);
  const userEmail = useSelector((state) => state.user.email);
  const dispatchFn = useDispatch();
  const { listenWord, isListenLoading } = useListen();

  const changeWordCategoryHandler = (nextCategory, id) => {
    if (!userEmail) {
      dispatchFn(errorActions.addError("Сначала войдите в аккаунт"));
      return;
    }

    try {
      const updatedWords = allWords.map((word) =>
        word.id === id ? { ...word, category: nextCategory } : word,
      );

      saveUserWords(userEmail, updatedWords);
      dispatchFn(wordsActions.changeWordCategory({ id, category: nextCategory }));
      dispatchFn(noticeActions.addNotice("Категория успешно изменена"));
    } catch (error) {
      dispatchFn(errorActions.addError("Не удалось изменить категорию"));
    }
  };

  const deleteWordHandler = (id) => {
    if (!userEmail) {
      dispatchFn(errorActions.addError("Сначала войдите в аккаунт"));
      return;
    }

    try {
      const updatedWords = allWords.filter((word) => word.id !== id);

      saveUserWords(userEmail, updatedWords);
      dispatchFn(wordsActions.deleteWord(id));
      dispatchFn(noticeActions.addNotice("Слово успешно удалено"));
    } catch (error) {
      dispatchFn(errorActions.addError("Не удалось удалить слово"));
    }
  };

  const filteredWords =
    category === "Все"
      ? words
      : words.filter((word) => word.category === category);

  return (
    <ul className={styles.wordList}>
      {filteredWords.map((wordObj) => (
        <li key={wordObj.id} className={styles.wordItem}>
          <div className={styles.word}>
            <span>Слово:</span>
            <div className={styles.value}>{wordObj.word}</div>
            <span>Перевод:</span>
            <div className={styles.value}>{wordObj.translation}</div>
          </div>

          <Select
            className={styles.category}
            onChange={(event) => {
              changeWordCategoryHandler(event.target.value, wordObj.id);
            }}
            value={wordObj.category}
          />
          <div className={styles.buttons}>
            <button
              className={styles.listen}
              disabled={isListenLoading}
              onClick={() => {
                listenWord(wordObj.translation);
              }}
            />
            <button
              className={styles.delete}
              onClick={() => {
                deleteWordHandler(wordObj.id);
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Filter;
