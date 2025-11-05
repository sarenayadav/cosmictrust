let img;
let letters = "COSMIC TRUST".split("");
let positions = [];
let shearIndex;
let shearValue;
let ellipseShape;

// GUI parameters
let params = {
  orderedLetters: false,
  savePNG: function() { saveCanvas('cosmic_trust', 'png'); },
  saveSVG: function() { saveSVGCanvas(); }
};

// Canvas sizes
let sizes = [
  [400, 400],
  [650, 250],
  [600, 400],
  [300, 500]
];

function preload() {
  img = loadImage("Grunge.jpg");
}

function setup() {
  let sizeIndex = localStorage.getItem("sizeIndex");
  if (sizeIndex === null) sizeIndex = 0;
  else sizeIndex = (parseInt(sizeIndex) + 1) % sizes.length;
  localStorage.setItem("sizeIndex", sizeIndex);

  let choice = sizes[sizeIndex];
  createCanvas(choice[0], choice[1]);

  // ---- dat.GUI ----
  let gui = new dat.GUI();
  gui.add(params, 'orderedLetters').name('Ordered Letters');
  gui.add(params, 'savePNG').name('Save PNG');
  gui.add(params, 'saveSVG').name('Save SVG');

  noStroke();
  textSize(100);
  textAlign(CENTER, CENTER);
  fill(0, 150);

  let letterHeight = textAscent() + textDescent();

  // Random positions
  for (let i = 0; i < letters.length; i++) {
    let w = textWidth(letters[i]);
    let x = random(w / 2, width - w / 2);
    let y = random(letterHeight / 2, height - letterHeight / 2);
    positions.push([x, y]);
  }

  shearIndex = floor(random(letters.length));
  shearValue = { shearX: random(-0.5, 0.5), shearY: random(-0.5, 0.5) };

  // Single stroked ellipse
  let w = random(50, 150);
  let h = random(50, 150);
  let x = random(w / 2, width - w / 2);
  let y = random(h / 2, height - h / 2);
  let shearXVal = random(-0.5, 0.5);
  let shearYVal = random(-0.5, 0.5);
  ellipseShape = { x, y, w, h, shearX: shearXVal, shearY: shearYVal };
}

function draw() {
  // Gradient background (for display only)
  let linear = drawingContext.createLinearGradient(0, 0, width, height);
  linear.addColorStop(0, "grey");
  linear.addColorStop(1, "black");
  drawingContext.fillStyle = linear;
  rect(0, 0, width, height);

  fill(200);
  ellipse(width / 2, height / 2, min(width, height) * 0.75);

  // Overlay texture (for display only)
  push();
  blendMode(DODGE);
  image(img, 0, 0, width, height);
  pop();

  // Draw letters
  blendMode(BLEND);
  fill(0, 150);
  for (let i = 0; i < letters.length; i++) {
    let x, y;
    if (params.orderedLetters) {
      let spacing = width / (letters.length + 1);
      x = spacing * (i + 1);
      y = height / 2;
    } else {
      [x, y] = positions[i];
    }
    push();
    translate(x, y);
    if (i === shearIndex) {
      shearX(shearValue.shearX);
      shearY(shearValue.shearY);
    }
    text(letters[i], 0, 0);
    pop();
  }

  // Draw ellipse
  push();
  translate(ellipseShape.x, ellipseShape.y);
  shearX(ellipseShape.shearX);
  shearY(ellipseShape.shearY);
  noFill();
  stroke(0, 150);
  strokeWeight(3);
  ellipse(0, 0, ellipseShape.w, ellipseShape.h);
  pop();
}

// ---- SVG Export ----
function saveSVGCanvas() {
  let svgCanvas = createGraphics(width, height, SVG);
  svgCanvas.textSize(100);
  svgCanvas.textAlign(CENTER, CENTER);

  // Base circle
  svgCanvas.fill(200);
  svgCanvas.ellipse(width / 2, height / 2, min(width, height) * 0.75);

  // Letters
  svgCanvas.fill(0, 150);
  for (let i = 0; i < letters.length; i++) {
    let x, y;
    if (params.orderedLetters) {
      let spacing = width / (letters.length + 1);
      x = spacing * (i + 1);
      y = height / 2;
    } else {
      [x, y] = positions[i];
    }
    svgCanvas.push();
    svgCanvas.translate(x, y);
    if (i === shearIndex) {
      svgCanvas.shearX(shearValue.shearX);
      svgCanvas.shearY(shearValue.shearY);
    }
    svgCanvas.text(letters[i], 0, 0);
    svgCanvas.pop();
  }

  // Stroked ellipse
  svgCanvas.push();
  svgCanvas.translate(ellipseShape.x, ellipseShape.y);
  svgCanvas.shearX(ellipseShape.shearX);
  svgCanvas.shearY(ellipseShape.shearY);
  svgCanvas.noFill();
  svgCanvas.stroke(0, 150);
  svgCanvas.strokeWeight(3);
  svgCanvas.ellipse(0, 0, ellipseShape.w, ellipseShape.h);
  svgCanvas.pop();

  save(svgCanvas, 'cosmic_trust.svg');
  svgCanvas.remove();
}
