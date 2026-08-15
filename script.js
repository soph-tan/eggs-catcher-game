//Move the catcher with the left and right arrow keys to catch the falling objects. 

/* VARIABLES */
let catcher, fallingObject;
let score = 0;
let drop = 0;
let backgroundImg, catcherImg, fallingObjectImg, homeScreenEggImg;
let restartButton, directionsButton, playButton, backButton;
let homeScreenEgg;
let screen = 0;

/* PRELOAD LOADS FILES */
function preload(){
  backgroundImg = loadImage("assets/barn.png");
  catcherImg = loadImage("assets/basket.png");
  fallingObjectImg = loadImage("assets/egg.png");
  homeScreenEggImg = loadImage("assets/egg.png");
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(400,400);
  noStroke();
  
  //Resize images
  backgroundImg.resize(100,0);
  catcherImg.resize(80,0);
  fallingObjectImg.resize(60,0);
  homeScreenEggImg.resize(400,0);
  
  // //Create catcher 
  // catcher = new Sprite(catcherImg,200,340,50,50,"k");
  // catcher.color = color(95,158,160);
  
  // //Create falling object
  // fallingObject = new Sprite(fallingObjectImg,100,0,20);
  // fallingObject.color = color(0,128,128);
  // fallingObject.vel.y = 2;
  // fallingObject.rotationLock = true;

  //Create egg seen on the home screen
  homeScreenEgg = new Sprite (homeScreenEggImg,500,500,"n");
  
  //Create buttons
  restartButton = new Sprite(-100,-100,250,50,"s");
  restartButton.color = "white";
  restartButton.textSize = 25;
  restartButton.text = "Click to restart.";

  directionsButton = new Sprite(-200,-200,100,50,"s");
  directionsButton.color = "white";
  directionsButton.textSize = 17;
  directionsButton.text = "Directions";

  playButton = new Sprite(-300,-300,100,50,"s");
  playButton.color = "white";
  playButton.textSize = 17;
  playButton.text = "Play";

  backButton = new Sprite(-400,-400,75,50,"s");
  backButton.color = "white";
  backButton.textSize = 15;
  backButton.text = "Back";

  homeScreen();
}

/* DRAW LOOP REPEATS */
function draw() {
  if(screen == 0) {
    if(directionsButton.mouse.presses()) {
      screen = 1;
      directionsScreen();
    }
    else if(playButton.mouse.presses()) {
      screen = 2;
      playScreenAssets();
    }
  }
  else if(screen==1) {
    if(backButton.mouse.presses()) {
      screen = 0;
      backButton.pos = {x: -400, y: -400};
      homeScreen();
    }
  }

  if(screen==2){
    //Run game
    background("#54C9EB");

    //Draw floor
    fill("#51C251");
    rect(0,275,400,150);
    
    //Draw barn
    image(backgroundImg,250,210);
    
    //If fallingObject reaches bottom, move back to random position at top
    if(fallingObject.y >= height) {
      fallingObject.y = 0;
      fallingObject.x = random(25, 375);
      fallingObject.vel.y = random(2,5);
      score = score - 1;
      drop = drop + 1;
    }
  
    //Move catcher
    if(kb.pressing("left")) {
      catcher.vel.x = -3;
    }
    else if(kb.pressing("right")) {
      catcher.vel.x = 3;
    }
    else {
      catcher.vel.x = 0;
    }
  
    //Stop catcher at edges of screen
    if(catcher.x < 50) {
      catcher.x = 50;
    }
    else if(catcher.x > 350) {
      catcher.x = 350;
    }
  
    //If fallingObject collides with catcher, move back to random position at top
    if(fallingObject.collides(catcher)) {
      fallingObject.y = 0;
      fallingObject.x = random(25, 375);
      fallingObject.vel.y = random(2,5);
      fallingObject.direction = "down";
      score = score + 1;
    }
  
    //Displays score
    fill(0);
    textSize(25);
    text("Score: " + score,25,40);
  
    //If one object has been dropped, display text
    if(drop == 1){
      textSize(12);
      text("Do not drop another object!", 25, 65);
    }
    
    //Lose state (score < 0)
    if(score < 0 || drop == 2) {
      loseState();
    }
  
    //Win state (score = 10)
    if(score == 10) {
      winState();
    }
  
    //allSprites.debug = mouse.pressing();
    }
}

function homeScreen() {
  background("#54C9EB");
  fill(0);
  textSize(25);
  text("Put all your eggs in a basket!", 40, 50);
  directionsButton.pos = {x: width/2-100, y: height/2 + 100};
  playButton.pos = {x: width/2 + 100, y: height/2 + 100};
  homeScreenEgg.pos = {x: width/2, y: height/2 - 135};
}

function directionsScreen() {
  background("#54C9EB");
  directionsButton.pos = {x: -200, y: -200};
  playButton.pos = {x: -300, y: -300};
  homeScreenEgg.pos = {x: 500, y: 500};
  fill(0);
  textSize(15);
  text("How to play: Move the catcher with the left and\nright arrow keys to catch the falling eggs.\n\nHow to win: Collect 10 eggs.\n\nIf you drop an egg twice or have a negative\nscore, you will lose!",50,100);
  backButton.pos = {x: width/2, y: height/2 + 100};
}

function playScreenAssets() {
  directionsButton.pos = {x: -200, y: -200};
  playButton.pos = {x: -300, y: -300};
  homeScreenEgg.pos = {x: 500, y: 500};
  
  //Create catcher 
  catcher = new Sprite(catcherImg,200,340,50,50,"k");
  catcher.color = color(95,158,160);
  
  //Create falling object
  fallingObject = new Sprite(fallingObjectImg,100,0,20);
  fallingObject.color = color(0,128,128);
  fallingObject.vel.y = 2;
  fallingObject.rotationLock = true;
}

function loseState() {
  background("#54C9EB");
  fallingObject.vel.y = 0;
  fallingObject.pos = {x: -100, y: -100};
  catcher.y = 500;
  backButton.pos = {x: -400, y: -400};
  textSize(30);
  text("You lose!", width/2 - 60,height/2 - 50);
  textSize(25);
  restartButton.pos = {x: width/2, y: height/2};
  restart();
}

function winState() {
  background("#54C9EB");
  fallingObject.vel.y = 0;
  fallingObject.pos = {x: -100, y: -100};
  catcher.y = 500;
  backButton.pos = {x: -400, y: -400};
  textSize(30);
  text("You win!", width/2 - 60,height/2 - 50);
  restartButton.pos = {x: width/2, y: height/2};
  restart();
}

function restart() {
  if(restartButton.mouse.presses()){
    restartButton.pos = {x: -100, y: -100};
    score = 0;
    drop = 0;
    catcher.pos = {x: 200, y: 340};
    fallingObject.y = 0;
    fallingObject.x = random(25, 375);
    fallingObject.vel.y = random(2,5);
    fallingObject.direction = "down";
  }
  
}