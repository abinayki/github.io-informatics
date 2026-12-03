const COLS = 18;
const ROWS = 8;
const GAP = 35;

function setup() {
  const canvas = createCanvas(760, 400);
  canvas.parent("sketch-holder");
  noLoop();
}

function draw() {
  background("#f2eee3");

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      if (random() < 0.14) continue;

      const x = 75 + col * GAP;
      const y = 80 + row * GAP;
      const mark = floor(random(3));

      noStroke();
      fill(mark === 2 ? "#c97855" : "#344c56");

      if (mark === 0) {
        circle(x, y, 5);
      } else if (mark === 1) {
        rect(x - 2, y - 7, 4, 14, 2);
      } else {
        rect(x - 7, y - 2, 14, 4, 2);
      }
    }
  }
}

function mousePressed() {
  redraw();
}
