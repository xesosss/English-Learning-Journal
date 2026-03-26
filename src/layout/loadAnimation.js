import styles from "./styles/IsLoading.module.css";

const LoadAnimation = (props) => {
  if (props.isLoading) {
    return (
      <div className={`${styles.box} ${props.className || ""}`}>
        {props.children}
        <div className={`${styles.spinner} ${props.spinClassName || ""}`}></div>
      </div>
    );
  }

  return <div>{props.children}</div>;
};

export default LoadAnimation;
