function setup() {
  createCanvas(500, 300);
  angleMode(DEGREES);
}

function draw() {
  drawBD();
  drawStage();
  
  // SkirtPlace
  const skirtX = width / 2;
  const skirtY = 0;
  const skirtTopW = 180;
  const skirtBottomW = 350;
  const skirtH = 100;
  
  push();
  translate(skirtX,skirtY);
  
  let legLength = 140;
  const legCount = 4;
  const margin = 20; 
  const shrink = 80;
  for (let i = 0; i < legCount; i++) {
    let legX = map(i, 0, legCount - 1, -skirtBottomW / 2 + margin + shrink, skirtBottomW / 2 - margin - shrink);
    drawLeg(legX, skirtH, legLength);
  }


  drawASkirt(skirtTopW, skirtBottomW, skirtH);
  drawWaistBelt(skirtTopW);

  pop();

  noLoop();
}


//  BackDot
function drawBD() {
  background("#858AE3"); 
  let dotSpacing = 50;
  let dotSize = 20;

  for (let y = 0; y <= height; y += dotSpacing) {
  for (let x = 0; x <= width; x += dotSpacing) {
 
  let offsetX = (y / dotSpacing) % 2 === 0 ? 0 :     dotSpacing / 2;
  fill("#FFBADB"); 
  noStroke();
  ellipse(x + offsetX, y, dotSize);
  }
 }
}


// Skirt
function drawASkirt(topW, bottomW, h) {
  noStroke();
  fill("#D3D2C7");
  beginShape();
  vertex(-topW/2, 0);
  bezierVertex(-topW/2 - 20, h*0.3, -bottomW/2 + 20, h*0.7, -bottomW/2, h);
  vertex(bottomW/2, h);
  bezierVertex(bottomW/2 - 20, h*0.7, topW/2 + 20, h*0.3, topW/2, 0);
  endShape(CLOSE);

// SkirtLine
  stroke(180);
  strokeWeight(1.5);
  for (let i = -2; i <= 2; i++) {
  let sx = map(i, -2, 2, -topW/2 + 10, topW/2 - 10);
  let ex = map(i, -2, 2, -bottomW/2 + 10, bottomW/2 - 10);
  noFill();
  beginShape();
  vertex(sx, 6);
  bezierVertex(sx + 10*i, h*0.35, ex - 10*i, h*0.7, ex, h - 6);
  endShape();
 }
}

// Belt
  function drawWaistBelt(width) {
  fill("#494850");
  noStroke();
  let beltH = 70;
  rectMode(CENTER);
  rect(0, 0, 200, 30, 5);
}

// Leg + Skate Shoes
function drawLeg(x, y, length) {
// Leg
  stroke("#8DF2A1");
  strokeWeight(24);
  line(x, y, x, y + length);

// Shoes
  noStroke();
  fill("#333"); 
  rectMode(CENTER);
  rect(x, y + length + 5, 40, 20, 4); 
  fill("#fff"); 
  
// Wheels
  let wheelY = y + length + 12;
  let wheelXOffset = 10;
  stroke("#ED217C");    
  strokeWeight(2);
  fill("#FFF"); 
  ellipse(x - wheelXOffset, wheelY, 13, 13);
  ellipse(x + wheelXOffset, wheelY, 13, 13);

}


// Stage
function drawStage() {
  noStroke();
  fill("#CBC8C00");
  rect(0, height - 60, width, 60);
  fill("#B0ADA5");
  ellipse(width/2, height-35, 400, 45);

}