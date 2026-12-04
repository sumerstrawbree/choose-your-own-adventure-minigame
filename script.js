// Press a button to choose your path
// See the README file for more information

/* VARIABLES */ 
let enterButton;
let a1Button;
let a2Button;
let b1Button;
let b2Button;
let screen = 0;

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(600, 400);
  textAlign(CENTER);
  textSize(20);
  noStroke();

   // Set up the home screen
  background("pink");
  textStyle(BOLD);
  textSize(30);
  text("POP STAR FOR A DAY!", width / 2, height / 2 - 100);
  textStyle(NORMAL);
  textSize(18);
  text("Your biggest day starts NOW!", width / 2, height / 2 - 50);
  text("You've always dreamed of becoming a pop star.\nCan you survive the spotlight?", width / 2, height / 2);
  
  // Create buttons for all screens
  enterButton = new Sprite(width/2, height/2 + 100);
  a1Button = new Sprite(-200, -200);
  a2Button = new Sprite(-50, -50);
  b1Button = new Sprite(-100, -100);
  b2Button = new Sprite(-150, -150);
  
}

/* DRAW LOOP REPEATS */
function draw() {
  // Display enter button
  enterButton.w = 120;
  enterButton.h = 50;
  enterButton.collider = "k";
  enterButton.text = "START";
  enterButton.color = "hotpink";

  // Check enter button
  if (enterButton.mouse.presses()) {
    print("pressed");
    showScreen1();
    screen = 1;
  }

  if (screen == 1) {
    if (a1Button.mouse.presses()) {
      print("Display screen 2");
      showScreen2();
      screen = 2;
    } else if (a2Button.mouse.presses()) {
      print("Display screen 5");
      showScreen5();
      screen = 5;
    }
  }
  
  else if (screen == 2) {
    if (b1Button.mouse.presses()){
      showScreen3();
      screen = 3;
    } else if (b2Button.mouse.presses()){
      showScreen4();
      screen = 4;
    }
  }

  print(screen);
}

  // FUNCTIONS TO DISPLAY SCREENS //
  function showScreen1() {
    background("paleturquoise");
    textSize(18);
    text("You wake up to 50 missed calls from your manager.\nYour first live TV interview is in one hour, and your concert is tonight!", width / 2, height / 2 - 120);
    text("What are you going to do?", width / 2, height / 2 - 30);
    
  enterButton.pos = { x: -100, y: -100};

  // Add A1 button
  a1Button.pos = { x: width/2 - 95, y: height/2 + 120 };
  a1Button.w = 175;
  a1Button.h = 55;
  a1Button.collider = "k";
  a1Button.color = "hotpink";
  a1Button.text = "Rush to the interview";

  // Add A2 button
  a2Button.pos = { x: width/2 + 95, y: height/2 + 120 };
  a2Button.w = 175;
  a2Button.h = 55;
  a2Button.collider = "k";
  a2Button.color = "hotpink";
  a2Button.text = "Ask to reschedule";
}

 function showScreen2() {
  background("palegreen");
  fill("black");
  textSize(18);
  text("You make it to the interview just in time!\nThe interviewer asks: \"What's one thing your fans\nwould never expect about you?\"", width / 2, height / 2 - 120);
  text("How will you respond?", width / 2, height / 2 - 30);

  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };

// B1 button
  b1Button.pos = { x: width/2 - 95, y: height/2 + 120 };
  b1Button.w = 175;
  b1Button.h = 55;
  b1Button.collider = "k";
  b1Button.color = "orchid";
  b1Button.text = "Give funny answer";

// Add B2 button
  b2Button.pos = { x: width/2 + 95, y: height/2 + 120 };
  b2Button.w = 175;
  b2Button.h = 55;
  b2Button.collider = "k";
  b2Button.color = "orchid";
  b2Button.text =  "Use media training";
}

function showScreen3() {
  background("hotpink");
  fill("black");
  text("SUPERSTAR STATUS!", width / 2, height / 2 - 100);
  text("Your hilarious answer goes viral!", width / 2, height / 2 - 50);
  text("Everyone is talking about you, and your concert sells out!", width / 2, height / 2);
  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -150, y: -150 };
}

function showScreen4() {
  background("plum");
  fill("black");
  text("RISING SUPERSTAR!", width / 2, height / 2 - 100);
  text("Your thoughtful answer impresses the audience.", width / 2, height / 2 - 50);
  text("A popular music producer notices your professionalism\nand offers you a special opportunity!", width / 2, height / 2);
  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -150, y: -150 };
}
  
function showScreen5() {

  background("darkslategray");
  fill("white");
  text("SECOND CHANCE!", width / 2, height / 2 - 100);
  text("Your manager reschedules the interview,\nbut you miss your chance to perform tonight...", width / 2, height / 2 - 50);
  text("But, you learn that being a superstar takes\npreparation, communication, and time management!", width / 2, height / 2);

  // Move extra buttons off screen
  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };
}