const { useState } = React;

const generateEmptyBoard = () => Array(9).fill("");
const firstPlayer = "X";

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

const getWinner = (board) => {
  const winningCells = winConditions.find((cells) => {
    const values = cells.map((cell) => board[cell]);
    const firstValue = values[0];
    if (!firstValue) return false;

    return values.every((value) => value === firstValue);
  });
  const winner = winningCells ? board[winningCells[0]] : null;

  return { winner, winningCells };
};

export function Board() {
  const [board, setBoard] = useState(generateEmptyBoard);

  const marksCount = board.reduce(
    (count, mark) => (mark ? count + 1 : count),
    0,
  );
  const player = marksCount % 2 === 0 ? "X" : "O";

  const { winner, winningCells } = getWinner(board);
  const hasWinner = winner !== null;
  const isDraw = !hasWinner && marksCount === board.length;

  const handleBtnClick = (index) => {
    if (board[index]) return;
    setBoard(board.map((v, i) => (i === index ? player : v)));
  };

  const handleReset = () => {
    setBoard(generateEmptyBoard());
  };

  const gridButtons = board.map((value, index) => {
    const isActive = !hasWinner && !value;
    const classes = ["square", "semibold"];
    if (hasWinner && winningCells.includes(index)) {
      classes.push("bg-accent-green");
    }
    return (
      <button
        key={index}
        type="button"
        className={classes.join(" ")}
        onClick={isActive ? () => handleBtnClick(index) : undefined}
        aria-disabled={!isActive}
        aria-label={`Square ${index + 1}, ${value || "empty"}`}
      >
        {value}
      </button>
    );
  });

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
      <h1>
        Tic Tac Toe / <i>revised</i>
      </h1>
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
