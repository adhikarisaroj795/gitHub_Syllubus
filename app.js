document.addEventListener("DOMContentLoaded", function () {
  // Elements
  const tabBtns = document.querySelectorAll(".tab-btn");
  const phaseContents = document.querySelectorAll(".phase-content");
  const dayCards = document.querySelectorAll(".day-card");
  const currentDayEl = document.getElementById("currentDay");
  const progressFill = document.getElementById("progressFill");
  const enrollBtn = document.getElementById("enrollBtn");
  const dayMarkers = document.querySelectorAll(".day-marker");

  // Initialize from localStorage or default to Day 1
  let currentDay = localStorage.getItem("gitCourseCurrentDay") || 1;
  currentDay = parseInt(currentDay);

  // Set initial state
  currentDayEl.textContent = currentDay;

  // Tab switching
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const phase = btn.getAttribute("data-phase");

      // Update active tab
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Show corresponding phase content
      phaseContents.forEach((content) => {
        content.classList.remove("active");
        if (content.id === phase) {
          content.classList.add("active");
        }
      });

      // Save to localStorage
      saveToLocalStorage();
      // Update progress
      updateProgress();
    });
  });

  // Day card accordion
  dayCards.forEach((card) => {
    const header = card.querySelector(".day-header");
    const dayNum = parseInt(card.getAttribute("data-day"));

    header.addEventListener("click", () => {
      // Close other cards
      dayCards.forEach((c) => {
        if (c !== card) c.classList.remove("active");
      });

      // Toggle current card
      card.classList.toggle("active");

      // Update current day and progress if opened
      if (card.classList.contains("active")) {
        // Only update if it's a different day
        if (currentDay !== dayNum) {
          currentDay = dayNum;
          currentDayEl.textContent = currentDay;

          // Save to localStorage
          saveToLocalStorage();
          updateProgress();
          updateDayMarkers();

          // Update phase tab if needed
          updatePhaseTab();
        }
      }
    });
  });

  // Day marker click functionality
  dayMarkers.forEach((marker, index) => {
    marker.addEventListener("click", () => {
      const dayNum = index + 1;

      // Update current day
      currentDay = dayNum;
      currentDayEl.textContent = currentDay;

      // Save to localStorage
      saveToLocalStorage();
      updateProgress();
      updateDayMarkers();

      // Update phase tab
      updatePhaseTab();

      // Close all cards first
      dayCards.forEach((card) => card.classList.remove("active"));

      // Find and open the corresponding day card
      const targetCard = document.querySelector(
        `.day-card[data-day="${dayNum}"]`,
      );
      if (targetCard) {
        targetCard.classList.add("active");

        // Scroll to the card smoothly
        targetCard.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Update progress bar and day markers
  function updateProgress() {
    const progress = (currentDay / 10) * 100;
    progressFill.style.width = `${progress}%`;
  }

  function updateDayMarkers() {
    dayMarkers.forEach((marker, index) => {
      marker.classList.remove("active");
      if (index + 1 <= currentDay) {
        marker.classList.add("active");
      }
    });
  }

  // Update active phase tab based on current day
  function updatePhaseTab() {
    if (currentDay <= 5) {
      // Phase 1
      const phase1Btn = document.querySelector('.tab-btn[data-phase="phase1"]');
      const phase1Content = document.getElementById("phase1");

      tabBtns.forEach((btn) => btn.classList.remove("active"));
      phaseContents.forEach((content) => content.classList.remove("active"));

      phase1Btn.classList.add("active");
      phase1Content.classList.add("active");
    } else {
      // Phase 2
      const phase2Btn = document.querySelector('.tab-btn[data-phase="phase2"]');
      const phase2Content = document.getElementById("phase2");

      tabBtns.forEach((btn) => btn.classList.remove("active"));
      phaseContents.forEach((content) => content.classList.remove("active"));

      phase2Btn.classList.add("active");
      phase2Content.classList.add("active");
    }
  }

  // Save current day to localStorage
  function saveToLocalStorage() {
    localStorage.setItem("gitCourseCurrentDay", currentDay);
    console.log(`Saved Day ${currentDay} to localStorage`);
  }

  // Reset progress button (optional - you can add this to your HTML)
  function createResetButton() {
    const resetBtn = document.createElement("button");
    resetBtn.innerHTML = '<i class="fas fa-redo"></i> Reset Progress';
    resetBtn.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: var(--gray);
      color: var(--light);
      border: 1px solid var(--light-gray);
      padding: 10px 15px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      font-size: 12px;
      z-index: 999;
      display: flex;
      align-items: center;
      gap: 5px;
      transition: var(--transition);
    `;

    resetBtn.addEventListener("mouseenter", () => {
      resetBtn.style.background = "var(--primary)";
      resetBtn.style.color = "white";
      resetBtn.style.borderColor = "var(--primary-dark)";
    });

    resetBtn.addEventListener("mouseleave", () => {
      resetBtn.style.background = "var(--gray)";
      resetBtn.style.color = "var(--light)";
      resetBtn.style.borderColor = "var(--light-gray)";
    });

    resetBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to reset your progress to Day 1?")) {
        currentDay = 1;
        currentDayEl.textContent = currentDay;
        saveToLocalStorage();
        updateProgress();
        updateDayMarkers();
        updatePhaseTab();

        // Close all cards and open Day 1
        dayCards.forEach((card) => card.classList.remove("active"));
        dayCards[0].classList.add("active");

        // Show confirmation
        alert("Progress reset to Day 1!");
      }
    });

    document.body.appendChild(resetBtn);
  }

  // Enroll button
  enrollBtn.addEventListener("click", () => {
    // Create a modal
    const modal = document.createElement("div");
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(13, 17, 23, 0.95);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      opacity: 0;
      animation: fadeIn 0.3s forwards;
    `;

    modal.innerHTML = `
      <div style="
        background: linear-gradient(135deg, #161b22 0%, #0d1117 100%);
        padding: 40px;
        border-radius: 20px;
        max-width: 500px;
        width: 90%;
        border: 1px solid #30363d;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        transform: translateY(20px);
        animation: slideUp 0.3s 0.1s forwards;
      ">
        <div style="text-align: center; margin-bottom: 30px;">
          <div style="
            background: linear-gradient(135deg, #f05133 0%, #6e44ff 100%);
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            font-size: 24px;
          ">
            <i class="fas fa-check"></i>
          </div>
          <h3 style="
            font-size: 28px;
            margin-bottom: 10px;
            background: linear-gradient(to right, #f0f6fc, #0d8bff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          ">
            Registration Successful!
          </h3>
          <p style="color: #8b949e; margin-bottom: 30px;">
            Welcome to the Git & GitHub Mastery course! Course details and schedule have been sent to your email.
            <br><br>
            <strong>Current Progress:</strong> Day ${currentDay} of 10
          </p>
        </div>
        <div style="display: flex; gap: 10px;">
          <button id="continueLearning" style="
            background: linear-gradient(135deg, #238636 0%, #2ea44f 100%);
            color: white;
            border: none;
            padding: 16px 24px;
            border-radius: 12px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            flex: 1;
            transition: transform 0.2s;
          ">
            <i class="fas fa-play-circle"></i> Continue Learning
          </button>
          <button id="closeModal" style="
            background: transparent;
            color: #8b949e;
            border: 1px solid #30363d;
            padding: 16px 24px;
            border-radius: 12px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            flex: 1;
            transition: all 0.2s;
          ">
            Close
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Add keyframes
    const style = document.createElement("style");
    style.textContent = `
      @keyframes fadeIn {
        to { opacity: 1; }
      }
      @keyframes slideUp {
        to { transform: translateY(0); opacity: 1; }
      }
      @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
      }
    `;
    document.head.appendChild(style);

    // Close modal
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.id === "closeModal") {
        modal.style.animation = "fadeOut 0.3s forwards";
        setTimeout(() => {
          document.body.removeChild(modal);
          document.head.removeChild(style);
        }, 300);
      }

      if (e.target.id === "continueLearning") {
        // Scroll to current day
        const targetCard = document.querySelector(
          `.day-card[data-day="${currentDay}"]`,
        );
        if (targetCard) {
          targetCard.classList.add("active");
          targetCard.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }

        modal.style.animation = "fadeOut 0.3s forwards";
        setTimeout(() => {
          document.body.removeChild(modal);
          document.head.removeChild(style);
        }, 300);
      }
    });
  });

  // Initialize on page load
  function initialize() {
    updateProgress();
    updateDayMarkers();
    updatePhaseTab();

    // Open the current day card
    const currentDayCard = document.querySelector(
      `.day-card[data-day="${currentDay}"]`,
    );
    if (currentDayCard) {
      currentDayCard.classList.add("active");
    }

    // Create reset button (optional)
    createResetButton();

    console.log(`Loaded from localStorage: Day ${currentDay}`);
  }

  // Start everything
  initialize();

  // Add keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    // Left arrow: Previous day
    if (e.key === "ArrowLeft" && currentDay > 1) {
      e.preventDefault();
      const prevDayMarker = dayMarkers[currentDay - 2];
      prevDayMarker.click();
    }

    // Right arrow: Next day
    if (e.key === "ArrowRight" && currentDay < 10) {
      e.preventDefault();
      const nextDayMarker = dayMarkers[currentDay];
      nextDayMarker.click();
    }

    // Space/Enter: Toggle current day card
    if (
      (e.key === " " || e.key === "Enter") &&
      !e.target.matches("button, input, textarea")
    ) {
      e.preventDefault();
      const currentCard = document.querySelector(
        `.day-card[data-day="${currentDay}"]`,
      );
      if (currentCard) {
        currentCard.querySelector(".day-header").click();
      }
    }
  });

  const handlePurchase = () => {
    console.log("hello");
  };
  const handlesale = () => {
    console.log("hello");
  };
  const handlegit = () => {
    console.log("hello");
  };
  const handlegithub = () => {
    console.log("hello");
  };
});

const addTwoNumber = (a, b) => {
  return a + b;
};
