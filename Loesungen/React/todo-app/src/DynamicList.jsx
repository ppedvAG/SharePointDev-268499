function DynamicList({ items }) {
  // Diese Komponente ist allgemein gehalten: Sie rendert beliebige Arrays als Liste.
  // Dadurch kann sie für verschiedene Inhalte wiederverwendet werden.
  return (
    <ul>
      {items && items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default DynamicList;
