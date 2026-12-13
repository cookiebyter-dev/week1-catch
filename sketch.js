// variables

let score = 0;
let y = 300;
let x = 200;
let xSpeed = 2;
let ySpeed = 2;

// setup

function setup() {
  createCanvas(400, 400);
}

function draw() {
  //console.log(x, y, score);

  // -background
  background(220);
  text("Score: " + score, 175, 50);

  // -circle

  moveBall();
  circle(x, y, 24);
}

// -Moveball

function moveBall() {
  x = x + xSpeed;
  y = y + ySpeed;

  if (x >= 388) {
    xSpeed = -xSpeed;
  }

  if (x <= 12) {
    xSpeed = -xSpeed;
  }

  if (y >= 388) {
    ySpeed = -ySpeed;
  }

  if (y <= 12) {
    ySpeed = -ySpeed;
  }
}

// Hitball
function mousePressed() {
  if (dist(mouseX, mouseY, x, y) <= 12) {
    score = score + 1;
    xSpeed = xSpeed * 1.1;
    ySpeed = ySpeed * 1.1;
  }
}
