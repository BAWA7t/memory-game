import React, { useEffect, useState } from "react";
import Scoreboard from "./Scoreboard";
//import "../App.css";

function CardGrid() {
  const [cards, setCards] = useState([]);
  const [score, setScore] = useState(0);
  //const [bestScore, setBestScore] = useState(0);
  const [clickedIds, setClickedIds] = useState(new Set());
  const [message, setMessage] = useState("");

  //Initialise score to 0
  //or use stored value on load or mount
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem("bestScore");
    return saved ? JSON.parse(saved) : 0;
  });

  // whenever score changes, save it
  useEffect(() => {
    localStorage.setItem("bestScore", JSON.stringify(score));
  }, [bestScore]);

  // Fetch Pokémon data
  useEffect(() => {
    async function fetchCards() {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=21"
        );
        const data = await response.json();

        const cardData = data.results.map((pokemon, index) => {
          const idMatch = pokemon.url.match(/\/pokemon\/(\d+)\//);
          const id = idMatch ? Number(idMatch[1]) : index + 1;
          return {
            id,
            name: pokemon.name,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
          };
        });

        setCards(cardData);
      } catch (error) {
        console.error("Failed to fetch Pokémon:", error);
      }
    }
    fetchCards();
  }, []);

  // Shuffle cards
  function shuffle() {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }

  // Handle card click
  function handleCardClick(cardId) {
    if (clickedIds.has(cardId)) {
      setScore(0);
      setClickedIds(new Set());
      setMessage("Game over! You clicked the same Pokémon twice.");
    } else {
      const newClickedIds = new Set(clickedIds);
      newClickedIds.add(cardId);
      setClickedIds(newClickedIds);
      setMessage("");

      const newScore = score + 1;
      setScore(newScore);

      if (newScore > bestScore) {
        setBestScore(newScore);
      }

      if (newScore === cards.length) {
        setMessage("You won! You clicked all Pokémon without duplicates.");
        setScore(0);
        setClickedIds(new Set());
      }

      shuffle();
    }
  }

  return (
    <div className="game-container">
      <div className="container">
        <div className="left">
          <h1 className="game-title">Pokémon Memory Game</h1>
          <p className="game-instructions">
            Click on Pokémon to gain points, but don't click the same one twice!
          </p>
        </div>
        <div className="right">
          <Scoreboard score={score} bestScore={bestScore} />
        </div>
      </div>

      {message && <div className="game-message">{message}</div>}

      <div className="card-grid">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`card ${clickedIds.has(card.id) ? "clicked" : ""}`}
            onClick={() => handleCardClick(card.id)}
          >
            <img src={card.image} alt={card.name} className="card-image" />
            <div className="card-name">{card.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardGrid;
