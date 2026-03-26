import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./styles/notice.module.css";
import { errorActions, noticeActions } from "../store";

const Notice = () => {
  const [messages, setMessages] = useState([]);
  const errorData = useSelector((state) => state.error);
  const noticeData = useSelector((state) => state.notice);
  const dispatchFn = useDispatch();

  useEffect(() => {
    if (!errorData.hasError) {
      return undefined;
    }

    setMessages((prevMessages) => [
      ...prevMessages,
      { type: "error", text: errorData.errorMessage },
    ]);

    const timer = setTimeout(() => {
      dispatchFn(errorActions.removeError());
      setMessages((prevMessages) =>
        prevMessages.filter((message) => message.type !== "error"),
      );
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, [dispatchFn, errorData.hasError, errorData.errorMessage]);

  useEffect(() => {
    if (!noticeData.hasNotice) {
      return undefined;
    }

    setMessages((prevMessages) => [
      ...prevMessages,
      { type: "notice", text: noticeData.noticeMessage },
    ]);

    const timer = setTimeout(() => {
      dispatchFn(noticeActions.removeNotice());
      setMessages((prevMessages) =>
        prevMessages.filter((message) => message.type !== "notice"),
      );
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, [dispatchFn, noticeData.hasNotice, noticeData.noticeMessage]);

  if (messages.length === 0) {
    return null;
  }

  return (
    <div className={styles.popupList}>
      {messages.map((message, index) => (
        <div
          key={`${message.type}-${index}`}
          className={`${styles.popup} ${styles.show} ${
            message.type === "error" ? styles.error : styles.notice
          }`}
        >
          <p>{message.text}</p>
        </div>
      ))}
    </div>
  );
};

export default Notice;
