import { useState } from "react";
import { useSelector } from "react-redux";
import Filter from "./Filter";
import styles from "./styles/wordList.module.css";
import Select from "../../layout/Select";
import Search from "../../layout/Search";

const WordList = () => {
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const words = useSelector((state) => state.words.filteredWords);
  const isEmpty = words.length === 0;

  return (
    <section className={styles.wordListSection}>
      <h2 className={styles.sectionTitle}>Словарь</h2>
      <hr className={styles.separator} />
      <div className={styles.search}>
        <Search />
        <Select
          className={styles.select}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          <option>Все</option>
        </Select>
      </div>
      <hr className={styles.separator} />
      {isEmpty && <p className={styles.empty}>Слов пока нет</p>}
      <Filter category={selectedCategory} />
    </section>
  );
};

export default WordList;
