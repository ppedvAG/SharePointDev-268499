import Headline from './components/Headline';

function ToDoListe({ children, items }) {
  // children wird als Überschrift verwendet.
  // items kommt als Prop aus der Elternkomponente und wird hier als Liste angezeigt.
  return (
    <div>
      <Headline>{children}</Headline>
      <ul>
        {items && items.map((item, index) => (
          // key hilft React, einzelne Listeneinträge eindeutig zu identifizieren.
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoListe;
