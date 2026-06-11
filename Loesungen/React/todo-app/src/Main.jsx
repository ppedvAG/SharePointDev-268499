import { useState, useEffect } from 'react';
import DynamicList from './DynamicList';

function Main() {
  // useState verwaltet den Zustand der Liste.
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3']);

  // useEffect reagiert auf Änderungen von items und läuft nach jedem Render mit aktualisiertem Wert.
  useEffect(() => {
    console.log('State wurde aktualisiert:', items);
  }, [items]);

  // Diese Funktion ersetzt die Liste durch ein neues Array.
  const handleUpdateItems = () => {
    setItems(['Neue Item 1', 'Neue Item 2', 'Neue Item 3', 'Neue Item 4']);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Main Komponente</h1>
      {/* Die aktuelle Liste wird an DynamicList als Prop übergeben. */}
      <DynamicList items={items} />
      <button onClick={handleUpdateItems} style={{ marginTop: '20px', padding: '10px 20px' }}>
        Update Items
      </button>
    </div>
  );
}

export default Main;
