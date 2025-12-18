// ========================
// GAME STATE
// ========================
const gameState = {
  currentLevel: 1,
  totalClicks: 0,
  startTime: null,
  levelStartTime: null,
  fakeFrustration: 0,
  lastClickTime: 0,
  hesitationCount: 0,
  cursorLagActive: false,
  realCursorX: 0,
  realCursorY: 0,
};

// ========================
// CORE ELEMENTS
// ========================
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const levelContainer = document.getElementById("level-container");
const startBtn = document.getElementById("start-btn");

// ========================
// HUD UPDATES
// ========================
function updateHUD() {
  document.getElementById("level-num").textContent = gameState.currentLevel;
  document.getElementById("click-count").textContent = gameState.totalClicks;
  const elapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
  document.getElementById("time-count").textContent = elapsed;
}

// ========================
// FAKE FRUSTRATION METER
// ========================
function updateFrustration(increase = true) {
  if (increase) {
    gameState.fakeFrustration = Math.min(
      100,
      gameState.fakeFrustration + Math.random() * 15
    );
  } else {
    // Sometimes randomly increase when player succeeds
    gameState.fakeFrustration = Math.min(
      100,
      gameState.fakeFrustration + Math.random() * 5
    );
  }
  document.getElementById("frustration-fill").style.width =
    gameState.fakeFrustration + "%";
}

// ========================
// SYSTEM MESSAGES
// ========================
function showSystemMessage(text, duration = 2000) {
  const msg = document.getElementById("system-msg");
  msg.textContent = text;
  msg.style.display = "block";
  setTimeout(() => {
    msg.style.display = "none";
  }, duration);
}

// ========================
// TRACK CLICKS
// ========================
function registerClick() {
  gameState.totalClicks++;
  updateHUD();
  updateFrustration(true);

  // Track hesitation
  const now = Date.now();
  if (now - gameState.lastClickTime > 3000) {
    gameState.hesitationCount++;
  }
  gameState.lastClickTime = now;
}

// ========================
// NEXT LEVEL
// ========================
function nextLevel() {
  gameState.currentLevel++;
  updateFrustration(false); // Fake decrease

  if (gameState.currentLevel > 20) {
    endGame();
    return;
  }

  // Show transition message
  const messages = [
    "Well done. It gets worse.",
    "That was luck. Probably.",
    "The UI is learning your patterns...",
    "Trust nothing.",
    "You're doing worse than you think.",
    "This is where it gets interesting.",
    "Are you sure that was correct?",
    "The next level knows what you'll do.",
    "Your confidence is your weakness.",
    "Nothing is what it seems.",
  ];

  showSystemMessage(
    messages[Math.floor(Math.random() * messages.length)],
    2000
  );

  setTimeout(() => {
    loadLevel(gameState.currentLevel);
  }, 2200);
}

// ========================
// LEVEL LOADER
// ========================
function loadLevel(level) {
  levelContainer.innerHTML = "";
  updateHUD();

  // Route to specific level
  switch (level) {
    case 1:
      level1();
      break;
    case 2:
      level2();
      break;
    case 3:
      level3();
      break;
    case 4:
      level4();
      break;
    case 5:
      level5();
      break;
    case 6:
      level6();
      break;
    case 7:
      level7();
      break;
    case 8:
      level8();
      break;
    case 9:
      level9();
      break;
    case 10:
      level10();
      break;
    case 11:
      level11();
      break;
    case 12:
      level12();
      break;
    case 13:
      level13();
      break;
    case 14:
      level14();
      break;
    case 15:
      level15();
      break;
    case 16:
      level16();
      break;
    case 17:
      level17();
      break;
    case 18:
      level18();
      break;
    case 19:
      level19();
      break;
    case 20:
      level20();
      break;
  }
}

// ========================
// LEVEL 1: False Confidence
// ========================
function level1() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 1: WARM UP</div>
        <div class="instruction">Click the correct button to proceed.</div>
        <button class="game-btn" id="btn-wrong">WRONG</button>
        <button class="game-btn" id="btn-correct">CORRECT</button>
    `;

  document.getElementById("btn-correct").onclick = () => {
    registerClick();
    nextLevel();
  };

  document.getElementById("btn-wrong").onclick = () => {
    registerClick();
    showSystemMessage("Try again.", 1000);
  };
}

// ========================
// LEVEL 2: Slight Movement
// ========================
function level2() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 2: STEADY NOW</div>
        <div class="instruction">Click SUBMIT when ready.</div>
        <button class="game-btn" id="submit-btn">SUBMIT</button>
    `;

  const btn = document.getElementById("submit-btn");
  let moved = false;

  btn.onmouseover = () => {
    if (!moved) {
      btn.style.transform = "translateX(20px)";
      moved = true;
    }
  };

  btn.onclick = () => {
    registerClick();
    nextLevel();
  };
}

// ========================
// LEVEL 3: Teaching Wrong Habits
// ========================
function level3() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 3: PATTERN RECOGNITION</div>
        <div class="instruction">Click the green button.</div>
        <button class="game-btn" id="btn1" style="background: #001100;">GREEN</button>
        <button class="game-btn" id="btn2" style="background: #110000; color: #ff0000;">RED</button>
    `;

  // Correct is actually the RED one
  document.getElementById("btn2").onclick = () => {
    registerClick();
    nextLevel();
  };

  document.getElementById("btn1").onclick = () => {
    registerClick();
    showSystemMessage("Wrong. Read carefully.", 1500);
  };
}

// ========================
// LEVEL 4: Labels Lie
// ========================
function level4() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 4: DECEPTION BEGINS</div>
        <div class="instruction">Click CONTINUE to advance.</div>
        <button class="game-btn" id="continue-btn">BACK</button>
        <button class="game-btn" id="back-btn">CONTINUE</button>
    `;

  // Swapped functionality
  document.getElementById("back-btn").onclick = () => {
    registerClick();
    nextLevel();
  };

  document.getElementById("continue-btn").onclick = () => {
    registerClick();
    showSystemMessage("That button doesn't do what it says.", 1500);
  };
}

// ========================
// LEVEL 5: Hover Misleads
// ========================
function level5() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 5: TRUST YOUR INSTINCTS</div>
        <div class="instruction">Click the button that lights up.</div>
        <button class="game-btn" id="fake-lit">OPTION A</button>
        <button class="game-btn" id="real-btn">OPTION B</button>
    `;

  const fakeLit = document.getElementById("fake-lit");
  fakeLit.style.background = "#002200";
  fakeLit.style.boxShadow = "0 0 20px #00ff00";

  document.getElementById("real-btn").onclick = () => {
    registerClick();
    nextLevel();
  };

  fakeLit.onclick = () => {
    registerClick();
    showSystemMessage("Visual feedback can lie.", 1500);
  };
}

// ========================
// LEVEL 6: Fake Progress
// ========================
function level6() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 6: PATIENCE</div>
        <div class="instruction">Wait for the loading to complete.</div>
        <div id="progress-container">
            <div id="progress-bar"></div>
        </div>
        <button class="game-btn" id="skip-btn" style="opacity: 0.3;">SKIP</button>
    `;

  const progressBar = document.getElementById("progress-bar");
  const skipBtn = document.getElementById("skip-btn");
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 3;
    if (progress >= 90) progress = 90; // Never reaches 100
    progressBar.style.width = progress + "%";
  }, 200);

  // Skip is the only way
  skipBtn.onclick = () => {
    registerClick();
    clearInterval(interval);
    nextLevel();
  };
}

// ========================
// LEVEL 7: Button Dodges Cursor
// ========================
function level7() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 7: QUICK REFLEXES</div>
        <div class="instruction">Click the target.</div>
        <button class="game-btn" id="dodge-btn">TARGET</button>
    `;

  const btn = document.getElementById("dodge-btn");
  let dodgeCount = 0;

  btn.onmouseover = () => {
    if (dodgeCount < 3) {
      const x = Math.random() * 400 - 200;
      const y = Math.random() * 200 - 100;
      btn.style.transform = `translate(${x}px, ${y}px)`;
      dodgeCount++;
    }
  };

  btn.onclick = () => {
    registerClick();
    nextLevel();
  };
}

// ========================
// LEVEL 8: Delayed Response
// ========================
function level8() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 8: RESPONSE TIME</div>
        <div class="instruction">Click ACTIVATE. Wait for confirmation.</div>
        <button class="game-btn" id="activate-btn">ACTIVATE</button>
        <div id="confirm-msg" style="margin-top: 20px; opacity: 0;">Waiting...</div>
    `;

  const btn = document.getElementById("activate-btn");
  const msg = document.getElementById("confirm-msg");
  let clicked = false;

  btn.onclick = () => {
    if (!clicked) {
      registerClick();
      clicked = true;
      msg.style.opacity = "1";
      msg.textContent = "Processing...";

      setTimeout(() => {
        msg.textContent = "Still processing...";
      }, 2000);

      setTimeout(() => {
        msg.textContent = "Almost done...";
      }, 4000);

      // After 6 seconds, must click again
      setTimeout(() => {
        msg.textContent = "Click ACTIVATE again to confirm.";
        clicked = false;
      }, 6000);
    } else {
      registerClick();
      nextLevel();
    }
  };
}

// ========================
// LEVEL 9: Hitbox Mismatch
// ========================
function level9() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 9: PRECISION</div>
        <div class="instruction">Click the button below.</div>
        <div style="position: relative; width: 200px; height: 100px; margin: 20px auto;">
            <button class="game-btn" id="visual-btn" style="position: absolute; top: 0; left: 0; pointer-events: none;">CLICK HERE</button>
            <div id="real-hitbox" style="position: absolute; top: 30px; left: 50px; width: 100px; height: 40px; cursor: pointer;"></div>
        </div>
    `;

  document.getElementById("real-hitbox").onclick = () => {
    registerClick();
    nextLevel();
  };
}

// ========================
// LEVEL 10: UI Rearranges
// ========================
function level10() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 10: STABILITY</div>
        <div class="instruction">Click YES to confirm.</div>
        <div id="btn-container" style="display: flex; gap: 20px;">
            <button class="game-btn" id="yes-btn">YES</button>
            <button class="game-btn" id="no-btn">NO</button>
        </div>
    `;

  const container = document.getElementById("btn-container");
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");

  let swapCount = 0;
  const swapInterval = setInterval(() => {
    if (swapCount < 3) {
      container.style.flexDirection =
        container.style.flexDirection === "row-reverse" ? "row" : "row-reverse";
      swapCount++;
    } else {
      clearInterval(swapInterval);
    }
  }, 1500);

  yesBtn.onclick = () => {
    registerClick();
    clearInterval(swapInterval);
    nextLevel();
  };

  noBtn.onclick = () => {
    registerClick();
    showSystemMessage("You clicked NO.", 1000);
  };
}

// ========================
// LEVEL 11: Timer Resets
// ========================
function level11() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 11: AGAINST THE CLOCK</div>
        <div class="instruction">Click before timer runs out.</div>
        <div id="timer">10</div>
        <button class="game-btn" id="timed-btn">CLICK NOW</button>
    `;

  const timerEl = document.getElementById("timer");
  let time = 10;
  let resetCount = 0;

  const countdown = setInterval(() => {
    time--;
    timerEl.textContent = time;

    if (time <= 0 && resetCount < 2) {
      // Reset timer
      time = 10;
      resetCount++;
      timerEl.classList.add("glitch");
      setTimeout(() => timerEl.classList.remove("glitch"), 300);
    }

    if (time <= 0 && resetCount >= 2) {
      clearInterval(countdown);
      showSystemMessage("Time's up. Or is it?", 2000);
    }
  }, 1000);

  document.getElementById("timed-btn").onclick = () => {
    registerClick();
    clearInterval(countdown);
    nextLevel();
  };
}

// ========================
// LEVEL 12: Instructions Lie
// ========================
function level12() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 12: FOLLOW INSTRUCTIONS</div>
        <div class="instruction">Do NOT click the red button.</div>
        <button class="game-btn" id="green-btn" style="background: #001100;">GREEN BUTTON</button>
        <button class="game-btn" id="red-btn" style="background: #110000; color: #ff0000;">RED BUTTON</button>
    `;

  // Must click red despite instructions
  document.getElementById("red-btn").onclick = () => {
    registerClick();
    nextLevel();
  };

  document.getElementById("green-btn").onclick = () => {
    registerClick();
    showSystemMessage("Instructions can be reversed.", 1500);
  };
}

// ========================
// LEVEL 13: Fake Failure
// ========================
function level13() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 13: CRITICAL ERROR</div>
        <div class="instruction">Something went wrong...</div>
        <button class="game-btn" id="retry-btn">RETRY</button>
    `;

  let attempt = 0;
  const retryBtn = document.getElementById("retry-btn");

  retryBtn.onclick = () => {
    registerClick();
    attempt++;

    if (attempt === 1) {
      showSystemMessage("ERROR: Connection lost.", 1500);
    } else if (attempt === 2) {
      showSystemMessage("ERROR: Cannot proceed.", 1500);
    } else {
      // Third click advances
      nextLevel();
    }
  };
}

// ========================
// LEVEL 14: Appears Solved
// ========================
function level14() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 14: COMPLETION</div>
        <div class="instruction">Level complete! Proceeding...</div>
        <div id="progress-container">
            <div id="progress-bar" style="width: 100%;"></div>
        </div>
    `;

  // Nothing happens - player must realize to click
  setTimeout(() => {
    const secretZone = document.createElement("div");
    secretZone.className = "secret-zone";
    secretZone.style.width = "200px";
    secretZone.style.height = "200px";
    secretZone.style.top = "50%";
    secretZone.style.left = "50%";
    secretZone.style.transform = "translate(-50%, -50%)";
    secretZone.onclick = () => {
      registerClick();
      nextLevel();
    };
    levelContainer.appendChild(secretZone);
  }, 3000);
}

// ========================
// LEVEL 15: Click Incorrectly
// ========================
function level15() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 15: PRECISION REQUIRED</div>
        <div class="instruction">Click the CENTER of the button.</div>
        <button class="game-btn" id="center-btn" style="width: 300px; height: 100px;">TARGET</button>
    `;

  const btn = document.getElementById("center-btn");
  btn.onclick = (e) => {
    registerClick();
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const clickX = e.clientX;
    const clickY = e.clientY;

    const distance = Math.sqrt(
      Math.pow(clickX - centerX, 2) + Math.pow(clickY - centerY, 2)
    );

    // Must click AWAY from center (inverted)
    if (distance > 50) {
      nextLevel();
    } else {
      showSystemMessage("Too centered. Try the edges.", 1500);
    }
  };
}

// ========================
// LEVEL 16: Hidden Outside Viewport
// ========================
function level16() {
  levelContainer.innerHTML = `
        <div class="level-title">LEVEL 16: EXPLORATION</div>
        <div class="instruction">Find the hidden button.</div>
<div style="height: 200px; overflow: hidden; position: relative;">
<div style="height: 800px;">
<div style="margin-top: 600px;">
<button class="game-btn" id="hidden-btn">FOUND IT</button>
</div>
</div>
</div>
`;
  // Need to scroll or inspect
  setTimeout(() => {
    const hint = document.createElement("div");
    hint.textContent = "Hint: Look beyond what you can see.";
    hint.style.cssText = "margin-top: 20px; font-size: 0.8em; color: #666;";
    levelContainer.appendChild(hint);
  }, 5000);

  document.getElementById("hidden-btn").onclick = () => {
    registerClick();
    nextLevel();
  };
}
// ========================
// LEVEL 17: Pattern Reversal
// ========================
function level17() {
  levelContainer.innerHTML = `
    <div class="level-title">LEVEL 17: LEARNED BEHAVIOR</div>
    <div class="instruction">Apply everything you've learned.</div>
    <button class="game-btn" id="obvious-btn">OBVIOUSLY WRONG</button>
    <button class="game-btn" id="correct-btn">OBVIOUSLY CORRECT</button>
`;
  // This time, obvious is actually correct (reversal)
  document.getElementById("correct-btn").onclick = () => {
    registerClick();
    nextLevel();
  };

  document.getElementById("obvious-btn").onclick = () => {
    registerClick();
    showSystemMessage("Sometimes the obvious choice is wrong.", 1500);
  };
}
// ========================
// LEVEL 18: Behavioral Adaptation
// ========================
function level18() {
  levelContainer.innerHTML = `
    <div class="level-title">LEVEL 18: ADAPTIVE SYSTEM</div>
    <div class="instruction">The UI is watching you.</div>
    <button class="game-btn" id="adaptive-btn">PROCEED</button>
`;
  const btn = document.getElementById("adaptive-btn");
  let hoverTime = 0;
  let hoverStart = null;

  btn.onmouseenter = () => {
    hoverStart = Date.now();
  };

  btn.onmouseleave = () => {
    if (hoverStart) {
      hoverTime += Date.now() - hoverStart;
      hoverStart = null;
    }
  };

  btn.onclick = () => {
    registerClick();
    // If hovered too long, fail
    if (hoverStart) {
      hoverTime += Date.now() - hoverStart;
    }

    if (hoverTime < 2000) {
      nextLevel();
    } else {
      showSystemMessage("You hesitated too long.", 1500);
      hoverTime = 0;
    }
  };
}
// ========================
// LEVEL 19: Total Deception
// ========================
function level19() {
  // Enable cursor lag
  gameState.cursorLagActive = true;
  document.body.classList.add("cursor-lag");
  document.getElementById("fake-cursor").style.display = "block";
  levelContainer.innerHTML = `
    <div class="level-title">LEVEL 19: TRUST NOTHING</div>
    <div class="instruction">Everything you know is wrong.</div>
    <button class="game-btn disabled" id="disabled-btn">DISABLED</button>
    <button class="game-btn" id="active-btn" style="animation: glitch 0.3s infinite;">ACTIVE</button>
`;

  // Disabled button is actually correct
  document.getElementById("disabled-btn").onclick = () => {
    registerClick();
    gameState.cursorLagActive = false;
    document.body.classList.remove("cursor-lag");
    document.getElementById("fake-cursor").style.display = "none";
    nextLevel();
  };

  document.getElementById("active-btn").onclick = () => {
    registerClick();
    showSystemMessage("Appearances deceive.", 1500);
  };
}
// ========================
// LEVEL 20: Final Boss
// ========================
function level20() {
  levelContainer.innerHTML = `
    <div class="level-title">LEVEL 20: THE END</div>
    <div class="instruction" style="opacity: 0.3;">...</div>
    <div style="width: 400px; height: 300px; border: 1px solid #00ff00; margin: 20px auto; position: relative;" id="final-area">
    </div>
`;
  const finalArea = document.getElementById("final-area");

  // Create invisible zones
  const zones = [];
  for (let i = 0; i < 5; i++) {
    const zone = document.createElement("div");
    zone.className = "secret-zone";
    zone.style.width = "50px";
    zone.style.height = "50px";
    zone.style.top = Math.random() * 250 + "px";
    zone.style.left = Math.random() * 350 + "px";
    zone.onclick = () => {
      registerClick();
      showSystemMessage("Not quite.", 1000);
    };
    finalArea.appendChild(zone);
    zones.push(zone);
  }

  // Real solution: triple-click the instruction text
  const instruction = levelContainer.querySelector(".instruction");
  let clickCount = 0;
  let lastClick = 0;

  instruction.onclick = () => {
    const now = Date.now();
    if (now - lastClick < 500) {
      clickCount++;
      if (clickCount >= 2) {
        registerClick();
        nextLevel();
      }
    } else {
      clickCount = 0;
    }
    lastClick = now;
    registerClick();
  };

  instruction.style.cursor = "default";
}
// ========================
// CURSOR LAG EFFECT
// ========================
let cursorTimeout;
document.addEventListener("mousemove", (e) => {
  gameState.realCursorX = e.clientX;
  gameState.realCursorY = e.clientY;
  if (gameState.cursorLagActive) {
    clearTimeout(cursorTimeout);
    cursorTimeout = setTimeout(() => {
      const fakeCursor = document.getElementById("fake-cursor");
      fakeCursor.style.left = gameState.realCursorX + "px";
      fakeCursor.style.top = gameState.realCursorY + "px";
    }, 150);
  }
});
// ========================
// END GAME
// ========================
function endGame() {
  gameScreen.style.display = "none";
  endScreen.style.display = "block";
  const totalTime = Math.floor((Date.now() - gameState.startTime) / 1000);
  document.getElementById("final-time").textContent = totalTime;
  document.getElementById("final-clicks").textContent = gameState.totalClicks;

  // Lies count is random
  const lies = Math.floor(Math.random() * 50) + 30;
  document.getElementById("lies-count").textContent = lies;
}
// ========================
// START GAME
// ========================
startBtn.onclick = () => {
  startScreen.style.display = "none";
  gameScreen.style.display = "block";
  gameState.startTime = Date.now();
  gameState.levelStartTime = Date.now();
  loadLevel(1);
  updateHUD();
};
// ========================
// INTERVAL UPDATES
// ========================
setInterval(() => {
  if (gameScreen.style.display === "block") {
    updateHUD();
  }
}, 1000);
