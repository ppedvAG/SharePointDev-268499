function Headline({ children }) {
  // children repräsentiert den Text, der zwischen den Tags der Komponente steht.
  // Damit kann diese Überschrift in anderen Komponenten wiederverwendet werden.
  return <h1>{children}</h1>;
}

export default Headline;
