const { useState } = React;

const winConditions = [
  // same row
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // same columns
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // diagonals
  [0, 4, 8],
  [2, 4, 6],
];
const generateEmptyBoard = () => Array(9).fill("");
const firstPlayer = "X";

export function Board() {
  const [board, setBoard] = useState(generateEmptyBoard());
  const [player, setPlayer] = useState(firstPlayer);

  const x = [];
  const o = [];
  for (let i = 0; i < board.length; i++) {
    const curr = board[i];
    if (curr === "X") {
      x.push(i);
    }
    if (curr === "O") {
      o.push(i);
    }
  }

  let winner;
  if (
    winConditions.some((condition) =>
      condition.every((cell) => x.includes(cell)),
    )
  ) {
    winner = "X";
  } else if (
    winConditions.some((condition) =>
      condition.every((cell) => o.includes(cell)),
    )
  ) {
    winner = "O";
  }
  const hasWinner = winner !== undefined;
  const isDraw = !hasWinner && board.every((cell) => cell);

  const switchPlayer = () => {
    setPlayer((prev) => (prev === "X" ? "O" : "X"));
  };

  const handleBtnClick = (index) => {
    if (board[index]) return;

    const iNum = Number(index);
    setBoard((prev) => prev.map((v, i) => (i === iNum ? player : v)));
    switchPlayer();
  };

  const handleReset = () => {
    setBoard(generateEmptyBoard());
    setPlayer(firstPlayer);
  };

  const gridButtons = board.map((value, index) => (
    <button
      key={index}
      id={index}
      onClick={!hasWinner ? () => handleBtnClick(index) : undefined}
      type="button"
      className="square semibold"
    >
      {value}
    </button>
  ));

  let statusText;
  const statusClasses = ["status"];
  if (hasWinner) {
    statusText = `Winner: ${winner}`;
    statusClasses.push("semibold", "accent-green");
  } else if (isDraw) {
    statusText = `It's a draw!`;
    statusClasses.push("semibold");
  } else {
    statusText = `Player: ${player}`;
  }

  return (
    <>
      <h1>Tic Tac Toe</h1>
      <div className="grid">{gridButtons}</div>
      <div role="status" className={statusClasses.join(" ")}>
        {statusText}
      </div>
      <button type="button" id="reset" onClick={handleReset}>
        Reset
      </button>
    </>
  );
}
