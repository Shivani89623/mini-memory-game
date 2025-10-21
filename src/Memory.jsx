
import { useState, useEffect } from "react";
const cardItems = ["🍎", "🍌", "🍇", "🍒", "🍊", "🍉"];

const App = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  // shuffle cards
  const shuffleCards = () => {
    const shuffled = [...cardItems, ...cardItems]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({ id: index, value: item }));
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
  };

  useEffect(() => {
    shuffleCards();
  }, []);

  const handleClick = (id) => {
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);
    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].value === cards[second].value) {
    
          setTimeout(() => {
          setMatched((prev) => [...prev, first, second]);
        }, 1000);
      }
      setTimeout(() => setFlipped([]), 800);
    }
  };

  return (
    <div className="container">
      <h2> Memory Game</h2>
       <button onClick={shuffleCards} className="restart">Restart Game</button>
      

      <div className="grid">
       { cards.map((card, index) => {
      

        if(matched.includes(index )){
          return <div key={card.id}> </div>
        }

            const isFlipped = flipped.includes(index)||matched.includes(index);

        
          return (
            <div
              key={card.id}
              className={`card ${isFlipped ? "flipped" : ""}`}
              onClick={() => handleClick(index)}
            >
              <div className="cardinner">
                <div className="front"></div>
                <div className="back">{card.value}</div>
              </div>
            </div>
          );
        })}
      </div>

      {matched.length === cards.length && <h3>✅  congratulation You Won!</h3>}
    </div>
  );
};

export default App;
