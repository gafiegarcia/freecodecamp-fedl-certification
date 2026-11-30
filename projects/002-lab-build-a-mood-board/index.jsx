const moodBoardItems = [
  {
    id: 0,
    color: "#535dca",
    image: "https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg",
    description: "Pathway",
  },
  {
    id: 1,
    color: "#5ea592",
    image: "https://cdn.freecodecamp.org/curriculum/labs/shore.jpg",
    description: "Shore",
  },
  {
    id: 2,
    color: "#25b814",
    image: "https://cdn.freecodecamp.org/curriculum/labs/grass.jpg",
    description: "Grass",
  },
  {
    id: 3,
    color: "#8e8034",
    image: "https://cdn.freecodecamp.org/curriculum/labs/ship.jpg",
    description: "Ship",
  },
  {
    id: 4,
    color: "#c97022",
    image: "https://cdn.freecodecamp.org/curriculum/labs/santorini.jpg",
    description: "Santorini",
  },
  {
    id: 5,
    color: "#873145",
    image: "https://cdn.freecodecamp.org/curriculum/labs/pigeon.jpg",
    description: "Pigeon",
  },
];

export function MoodBoardItem({ color, image, description }) {
  const style = { backgroundColor: color };
  return (
    <div className="mood-board-item" style={style}>
      <img src={image} alt="" className="mood-board-image" />
      <h3 className="mood-board-text">{description}</h3>
    </div>
  );
}

export function MoodBoard() {
  return (
    <div>
      <h1 className="mood-board-heading">Destination Mood Board</h1>
      <div className="mood-board">
        {moodBoardItems.map(({ id, ...props }) => (
          <MoodBoardItem key={id} {...props} />
        ))}
      </div>
    </div>
  );
}
