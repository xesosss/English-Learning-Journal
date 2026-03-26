import { useEffect, useState } from "react";
import styles from "./styles/form.module.css";
import Select from "../layout/Select";
import Button from "../layout/button";
import LoadAnimation from "../layout/loadAnimation";
import useValidationAndSubmission from "../hoooks/useValidationAndSubmission";
import useTranslate from "../hoooks/useTranslate";

const Form = () => {
  const [word, setWord] = useState("");
  const [translation, setTranslation] = useState("");
  const [category, setCategory] = useState("");
  const [formIsValid, setFormIsValid] = useState(true);
  const { translatedWord, translateWord, isTranslateLoading } = useTranslate();
  const { validate, isSubmitLoading } = useValidationAndSubmission();

  const handleAddWord = async (event) => {
    event.preventDefault();

    if (word && translation && category) {
      setFormIsValid(true);
    } else {
      setFormIsValid(false);
      return;
    }

    const success = await validate({
      id: word,
      word,
      translation,
      category,
    });

    if (success) {
      setWord("");
      setTranslation("");
      setCategory("");
      translateWord("");
    }
  };

  useEffect(() => {
    if (translatedWord) {
      setTranslation(translatedWord);
    }
  }, [translatedWord]);

  const inputClass = (field) =>
    `${styles.input} ${!formIsValid && !field ? styles.invalid : ""}`;

  return (
    <div>
      {!formIsValid && (
        <p className={styles.error}>Поля не могут быть пустыми</p>
      )}
      <form className={styles.form} onSubmit={handleAddWord}>
        <input
          type="text"
          id="word"
          name="word"
          placeholder="Введите слово"
          value={word}
          onChange={(event) => setWord(event.target.value)}
          className={inputClass(word)}
        />
        <Button
          type="button"
          onClick={() => translateWord(word)}
          disabled={isTranslateLoading}
        >
          <LoadAnimation isLoading={isTranslateLoading}>
            Перевести
          </LoadAnimation>
        </Button>

        <input
          type="text"
          id="translation"
          name="translation"
          placeholder="Перевод"
          value={translation}
          onChange={(event) => setTranslation(event.target.value)}
          className={inputClass(translation)}
        />

        <Select
          id="category"
          name="category"
          value={category}
          required
          onChange={(event) => setCategory(event.target.value)}
          className={inputClass(category)}
        >
          <option value="" disabled>
            -- Выберите категорию --
          </option>
        </Select>

        <Button type="submit" disabled={isSubmitLoading}>
          <LoadAnimation isLoading={isSubmitLoading}>
            Добавить слово
          </LoadAnimation>
        </Button>
      </form>
    </div>
  );
};

export default Form;
