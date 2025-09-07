import React from "react";

//score and bestscore will be passed to as props

function Scoreboard({ score, bestScore }) {
  return (
    <div className="scoreboard">
      <div className="score">
        <div className="label">Score</div>
        <div className="value">{score}</div>
      </div>

      <div className="best">
        <div className="label">Best</div>
        <div className="value">{bestScore}</div>
      </div>
    </div>
  );
}

export default Scoreboard;
