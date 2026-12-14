const shareButton = document.getElementById("shareButton");
const copyButton = document.getElementById("copyButton");
const shareStatus = document.getElementById("shareStatus");

const shareTitle = "Merry Christmas from Don Caleb Legacy 🎄";
const shareText = "Spread the joy of Christmas! Send this special greeting to your family and friends.";

// Christmas Day at midnight in the Philippines (UTC+8).
const christmasDate = new Date("2026-12-25T00:00:00+08:00").getTime();

function updateChristmasCountdown() {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const messageEl = document.getElementById("countdown-message");
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl || !messageEl) return;

  const remaining = christmasDate - Date.now();
  if (remaining <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    messageEl.textContent = "Merry Christmas from Don Caleb Legacy!";
    if (countdownTimer) clearInterval(countdownTimer);
    return;
  }

  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

let countdownTimer = null;
updateChristmasCountdown();
countdownTimer = setInterval(updateChristmasCountdown, 1000);

async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    if (shareStatus) shareStatus.textContent = "Greeting link copied. Send it to your family and friends!";
    if (copyButton) copyButton.textContent = "Link copied ✓";
  } catch (error) {
    if (shareStatus) shareStatus.textContent = "Please copy the website address from your browser and share it.";
  }
}

if (copyButton) copyButton.addEventListener("click", copyLink);

if (shareButton) {
  shareButton.addEventListener("click", async () => {
    const shareData = {
      title: shareTitle,
      text: shareText,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);

        if (shareStatus) {
          shareStatus.textContent =
            "Thank you for sharing the Christmas joy!";
        }
        return;

      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }

    await copyLink();

    if (shareStatus) {
      shareStatus.textContent =
        "Greeting link copied! Paste it into Messenger, Facebook, or share it with your friends and family!";
    }
  });
}
// Floating Christmas Music Controls
const musicButton = document.getElementById("musicButton");
const christmasMusic = document.getElementById("christmasMusic");

if (musicButton && christmasMusic) {
  musicButton.addEventListener("click", async () => {
    if (christmasMusic.paused) {
      try {
        await christmasMusic.play();
        musicButton.textContent = "♫";
        musicButton.classList.add("playing");
        musicButton.setAttribute("aria-label", "Pause Christmas music");
        musicButton.setAttribute("aria-pressed", "true");
      } catch (error) {
        musicButton.textContent = "♪";
        musicButton.classList.remove("playing");
        musicButton.setAttribute("aria-label", "Play Christmas music");
        musicButton.setAttribute("aria-pressed", "false");
        alert("Music could not be played. Please check the audio file.");
      }
    } else {
      christmasMusic.pause();
      musicButton.textContent = "♪";
      musicButton.classList.remove("playing");
      musicButton.setAttribute("aria-label", "Play Christmas music");
      musicButton.setAttribute("aria-pressed", "false");
    }
  });
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden && christmasMusic) {
    christmasMusic.pause();
    musicButton.textContent = "♪";
    musicButton.classList.remove("playing");
    musicButton.setAttribute("aria-pressed", "false");
  }
});
