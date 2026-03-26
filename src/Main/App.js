import { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./styles/App.module.css";
import Form from "../User/form";
import WordCard from "../layout/wordCard";
import WordList from "../User/list/wordList";
import Notice from "../layout/notice";
import Auth from "../Auth/Auth";
import { userActions, wordsActions } from "../store";
import {
  getSessionUser,
  getUserWords,
  logoutLocalUser,
} from "../services/localStorage";

const App = () => {
  const { isLoggedIn, email } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const sessionUser = getSessionUser();

    if (!sessionUser) {
      return;
    }

    dispatch(userActions.setUser(sessionUser));
    dispatch(wordsActions.setWords(getUserWords(sessionUser.email)));
  }, [dispatch]);

  const logoutUser = () => {
    logoutLocalUser();
    dispatch(userActions.clearUser());
    dispatch(wordsActions.clearWords());
  };

  return (
    <Fragment>
      <Notice />
      {!isLoggedIn && (
        <div className={styles.appContainerAuth}>
          <header className={styles.header}>
            <h1 className={styles.title}>Language Learning Journal</h1>
          </header>
          <Auth />
        </div>
      )}
      {isLoggedIn && (
        <div className={styles.appContainer}>
          <header className={styles.header}>
            <h1 className={styles.title}>Language Learning Journal</h1>
            <div className={styles.label}>
              <h2>{email}</h2>
              <button className={styles.signout} onClick={logoutUser}>
                Выйти
              </button>
            </div>
          </header>

          <main className={styles.main}>
            <WordCard />
            <hr className={styles.line} />
            <section className={styles.wordInputSection}>
              <h2 className={styles.sectionTitle}>Добавить слово</h2>
              <hr className={styles.separator} />
              <Form />
            </section>
            <hr className={styles.line} />
            <WordList />
          </main>
        </div>
      )}
    </Fragment>
  );
};

export default App;
