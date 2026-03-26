import styles from "./styles/button.module.css";

const Button = (props) => {
  const { children, ...rest } = props;

  return (
    <button className={styles.button} {...rest}>
      {children}
    </button>
  );
};

export default Button;
