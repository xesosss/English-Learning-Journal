const Select = (props) => {
  return (
    <select className={props.className} {...props}>
      {props.children}
      <option value="Еда">Еда</option>
      <option value="Путешествия">Путешествия</option>
      <option value="Работа">Работа</option>
      <option value="Другое">Другое</option>
    </select>
  );
};

export default Select;
