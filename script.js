const teams = [
  { name: "Bruin", color: "#8B4513" },
  { name: "Geel", color: "#FFD700" },
  { name: "Oranje", color: "#FFA500" },
  { name: "Donkerblauw", color: "#001F3F" },
  { name: "Blauw", color: "#1E90FF" },
  { name: "Paars", color: "#800080" },
  { name: "Lichtroze", color: "#FFC0CB" },
  { name: "Pastelgroen", color: "#77dd77" },
  { name: "Rood", color: "#bd4444" },
  { name: "Groen", color: "#64b292" },
];

const scoreboard = document.getElementById("scoreboard");
const mainContainer = document.getElementById("main-container");

teams.forEach((team) => {
  const container = document.createElement("div");
  container.className = "team-container";
  container.style.backgroundColor = team.color;

  // --- Nieuw: label boven de score ---
  const scoreLabel = document.createElement("div");
  scoreLabel.className = "score-label";
  scoreLabel.textContent = "Score";
  container.appendChild(scoreLabel);

  const score = document.createElement("div");
  score.className = "score";
  const savedScore = localStorage.getItem(team.name);
  score.textContent = savedScore ? savedScore : "0";
  container.appendChild(score);

  // --- Nieuw: label boven de teamnaam ---
  const teamLabel = document.createElement("div");
  teamLabel.className = "team-label";
  teamLabel.textContent = "Team:";
  container.appendChild(teamLabel);

  const name = document.createElement("div");
  name.className = "team-name";
  name.textContent = team.name;
  container.appendChild(name);

  const buttons = document.createElement("div");
  buttons.className = "buttons";
  [1, 5, 10].forEach((points) => {
    const button = document.createElement("button");
    button.className = "score-button";
    button.textContent = `+ ${points}`;
    button.addEventListener("click", () => {
      const currentScore = parseInt(score.textContent, 10);
      const newScore = currentScore + points;
      score.textContent = newScore;
      localStorage.setItem(team.name, newScore);
    });
    buttons.appendChild(button);
  });
  container.appendChild(buttons);

  scoreboard.appendChild(container);
});

// Reset-knop
const resetButton = document.createElement("button");
resetButton.textContent = "Reset Scores";
resetButton.id = "reset-button";
resetButton.addEventListener("click", () => {
  teams.forEach((team) => {
    localStorage.setItem(team.name, 0);
  });
  location.reload();
});
mainContainer.appendChild(resetButton);
