// 🔐 Constants
const BOARD_SIZE = 10;
let board = [];
let packetPos = { x: 1, y: 1 };
let target = { x: 8, y: 8 };

// 🔧 Firewall rules: [y][x] = { port, proto, allowed }
const rules = {
  '1,3': { port: 22, proto: 'TCP', allowed: false },
  '3,5': { port: 443, proto: 'TCP', allowed: false },
  '5,2': { port: 53, proto: 'UDP', allowed: true },
  '6,6': { port: 80, proto: 'TCP', allowed: true },
  '7,8': { port: 21, proto: 'TCP', allowed: false },
  '4,7': { port: 0, proto: 'ICMP', allowed: true }, // ping
};

// 🧱 Initialize Game Board
function initGame() {
  const gameBoard = document.getElementById("game-board");
  gameBoard.innerHTML = "";
  board = Array(BOARD_SIZE).fill().map(() => Array(BOARD_SIZE).fill("path"));

  // Set start and end
  board[1][1] = "start";  // Start (green)
  board[8][8] = "end";    // Server (blue)

  // Apply blocked cells based on rules
  for (let y = 0; y < BOARD_SIZE; y++) {
    for (let x = 0; x < BOARD_SIZE; x++) {
      const key = `${y},${x}`;
      if (rules[key] && !rules[key].allowed) {
        board[y][x] = "blocked";
      }
    }
  }

  renderBoard();
  updatePacketInfo();
  document.getElementById("message").textContent = "";
}

// 🎨 Render the Board
function renderBoard() {
  const gameBoard = document.getElementById("game-board");
  gameBoard.innerHTML = "";

  for (let y = 0; y < BOARD_SIZE; y++) {
    for (let x = 0; x < BOARD_SIZE; x++) {
      const cell = document.createElement("div");
      cell.className = `cell ${board[y][x]}`;
      cell.dataset.x = x;
      cell.dataset.y = y;

      // Add tooltip and label for rule cells
      const ruleKey = `${y},${x}`;
      if (rules[ruleKey]) {
        const r = rules[ruleKey];
        cell.title = `${r.proto}:${r.port} (${r.allowed ? 'ALLOW' : 'DENY'})`;
        if (r.port === 0) {
          cell.textContent = 'ICMP';
        } else {
          cell.textContent = r.port;
        }
      }

      gameBoard.appendChild(cell);
    }
  }

  // Place packet
  const packetCell = document.querySelector(`.cell[data-x="${packetPos.x}"][data-y="${packetPos.y}"]`);
  if (packetCell) packetCell.classList.add("packet");
}

// 📛 Update Packet Info
function updatePacketInfo() {
  document.getElementById("packet-info").textContent = "TCP:80";
}

// 🚶 Move Packet
function movePacket(dx, dy) {
  const newX = packetPos.x + dx;
  const newY = packetPos.y + dy;

  // Out of bounds
  if (newX < 0 || newX >= BOARD_SIZE || newY < 0 || newY >= BOARD_SIZE) return;

  const ruleKey = `${newY},${newX}`;
  const rule = rules[ruleKey];

  if (board[newY][newX] === "blocked") {
    const msg = rule 
      ? `⚠️ Blocked: ${rule.proto}:${rule.port} not allowed!` 
      : "⚠️ Invalid move!";
    document.getElementById("message").textContent = msg;
    return;
  }

  packetPos.x = newX;
  packetPos.y = newY;

  renderBoard();

  // Win condition
  if (packetPos.x === target.x && packetPos.y === target.y) {
    document.getElementById("message").innerHTML = `
      🎉 <strong>Packet Delivered!</strong><br>
      Flag: <code>CTF{f1r3w4ll_byp4ss_101}</code>
    `;
  }
}

// ⌨️ Keyboard Controls
document.addEventListener("keydown", (e) => {
  switch(e.key) {
    case "ArrowUp": e.preventDefault(); movePacket(0, -1); break;
    case "ArrowDown": e.preventDefault(); movePacket(0, 1); break;
    case "ArrowLeft": e.preventDefault(); movePacket(-1, 0); break;
    case "ArrowRight": e.preventDefault(); movePacket(1, 0); break;
  }
});

// 🔘 Button Listeners
document.getElementById("reset").addEventListener("click", () => {
  packetPos = { x: 1, y: 1 };
  initGame();
});

document.getElementById("show-rules").addEventListener("click", () => {
  document.getElementById("rules-modal").classList.remove("hidden");
});

// ✅ Fixed: Close Modal Button
document.getElementById("close-modal").addEventListener("click", () => {
  document.getElementById("rules-modal").classList.add("hidden");
});

// ✅ Optional: Click outside to close
window.addEventListener("click", (e) => {
  const modal = document.getElementById("rules-modal");
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});

// 🚀 Start the Game
initGame();