let discoBalls = [];
let timer = 0;

const EMOJIS = [
  "."
];

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
}

function draw() {
  clear();
  timer++;

  // steady gentle spawn
  if (timer % 60 === 0) {
    discoBalls.push(makeBall(random(width), -40));
  }

  for (let i = discoBalls.length - 1; i >= 0; i--) {
    const b = discoBalls[i];

    b.x += b.vx;
    b.y += b.vy;

    textSize(b.size);
    fill(255);
    text(b.emoji, b.x, b.y);

    if (b.y > height + 60) {
      discoBalls.splice(i, 1);
    }
  }
}

function makeBall(x, y) {
  return {
    x,
    y,
    size: random(22, 36),
    vx: random(-0.15, 0.15),
    vy: random(1, 1.8),
    emoji: random(EMOJIS) // 🎲 random pick
  };
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
