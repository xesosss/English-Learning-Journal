import { useDispatch } from "react-redux";
import { wordsActions } from "../store";
import styles from "./styles/Search.module.css";

const Search = () => {
  const dispatchFn = useDispatch();

  const searchWordHandler = (event) => {
    if (event.target.value.trim() === "") {
      dispatchFn(wordsActions.resetWords());
    } else {
      dispatchFn(wordsActions.searchWord(event.target.value));
    }
  };

  return (
    <input
      className={styles.search}
      onChange={searchWordHandler}
      placeholder="Поиск слова"
    />
  );
};

export default Search;
