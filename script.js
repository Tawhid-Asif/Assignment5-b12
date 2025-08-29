// heart icon function
const heartCounter = document.getElementById("heart-icon-nav");
  let count = 0;

  // Select all heart buttons in cards
  const heartButtons = document.querySelectorAll(".heart-btn");

  // Add click event to each heart button
  heartButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      count++;
      heartCounter.textContent = count;
    });
  });

// call function

let coins = 100;
const coinCounter = document.getElementById("coin-count");
const callHistory = document.getElementById("call-history");
const clearHistoryBtn = document.getElementById("clear-history");

const callButtons = document.querySelectorAll(".call-btn");

callButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const service = btn.getAttribute("data-service");
    const number = btn.getAttribute("data-number");

    // Check coins
    if (coins < 20) {
      alert("⚠️ Not enough coins to make a call!");
      return;
    }

    // Deduct coins
    coins -= 20;
    coinCounter.textContent = coins;

    // Show alert
    alert(`📞 Calling ${service} at ${number}`);

    // Get current time
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // Add to call history
    const li = document.createElement("li");
    li.textContent = `${service} — ${number} (Called at ${timeString})`;
    callHistory.appendChild(li);
  });
});

// Clear history
clearHistoryBtn.addEventListener("click", () => {
  callHistory.innerHTML = "";
});


// Copy Buttons 
 
let copyCount = 0;
const copyCountDisplay = document.querySelector(".bg-[#00A63E] span"); // navbar copy count
const copyButtons = document.querySelectorAll(".copy-btn");

copyButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const number = btn.closest(".max-w-sm").querySelector("h1 + p + h1").textContent; // grabs number from card
    navigator.clipboard.writeText(number).then(() => {
      alert(`✅ Number ${number} copied to clipboard!`);
      copyCount++;
      copyCountDisplay.textContent = copyCount;
    }).catch(err => {
      alert("❌ Failed to copy number!");
    });
  });
});