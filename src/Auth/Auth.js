import { Fragment, useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./styles/auth.module.css";
import LoadAnimation from "../layout/loadAnimation";
import { errorActions, userActions, wordsActions } from "../store";
import {
  getUserWords,
  loginLocalUser,
  registerLocalUser,
} from "../services/localStorage";

const errorMessages = {
  EMAIL_EXISTS: "Пользователь с таким email уже существует",
  INVALID_EMAIL: "Некорректный формат email",
  WEAK_PASSWORD: "Пароль должен содержать минимум 6 символов",
  USER_NOT_FOUND: "Пользователь с таким email не найден",
  INVALID_CREDENTIAL: "Неверный пароль",
  MISSING_PASSWORD: "Введите пароль",
};

const Auth = () => {
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [actionType, setActionType] = useState("");
  const dispatch = useDispatch();

  const handleAuthSuccess = (user) => {
    dispatch(userActions.setUser(user));
    dispatch(wordsActions.setWords(getUserWords(user.email)));
  };

  const showAuthError = (errorCode) => {
    dispatch(
      errorActions.addError(
        errorMessages[errorCode] || "Не удалось выполнить авторизацию",
      ),
    );
  };

  const registerUser = (event) => {
    event.preventDefault();
    setIsAuthLoading(true);

    try {
      const user = registerLocalUser({ email, password });
      handleAuthSuccess(user);
    } catch (error) {
      showAuthError(error.message);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const loginUser = (event) => {
    event.preventDefault();
    setIsAuthLoading(true);

    try {
      const user = loginLocalUser({ email, password });
      handleAuthSuccess(user);
    } catch (error) {
      showAuthError(error.message);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleCancel = () => {
    setActionType("");
    setEmail("");
    setPassword("");
  };

  const action =
    actionType === "registration" ? (
      <div className={styles.appContainer}>
        <form className={styles.form} onSubmit={registerUser}>
          <label className={styles.label}>Регистрация</label>
          <input
            className={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <input
            className={styles.input}
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button
            disabled={isAuthLoading}
            className={styles.buttonAction}
            type="submit"
          >
            <LoadAnimation isLoading={isAuthLoading}>
              Зарегистрироваться
            </LoadAnimation>
          </button>
          <button
            className={styles.buttonAction}
            type="button"
            onClick={handleCancel}
          >
            Отмена
          </button>
        </form>
      </div>
    ) : (
      <div className={styles.appContainer}>
        <form className={styles.form} onSubmit={loginUser}>
          <label className={styles.label}>Вход</label>
          <input
            className={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <input
            className={styles.input}
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button
            disabled={isAuthLoading}
            className={styles.buttonAction}
            type="submit"
          >
            <LoadAnimation isLoading={isAuthLoading}>Войти</LoadAnimation>
          </button>
          <button
            className={styles.buttonAction}
            type="button"
            onClick={handleCancel}
          >
            Отмена
          </button>
        </form>
      </div>
    );

  return (
    <Fragment>
      {!actionType && (
        <div className={styles.appContainer}>
          <button
            className={styles.button}
            onClick={() => setActionType("registration")}
          >
            Регистрация
          </button>
          <button className={styles.button} onClick={() => setActionType("login")}>
            Вход
          </button>
        </div>
      )}
      {actionType && action}
    </Fragment>
  );
};

export default Auth;
