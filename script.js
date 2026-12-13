const shareButton = document.getElementById("shareButton");
const copyButton = document.getElementById("copyButton");
const shareStatus = document.getElementById("shareStatus");

const shareTitle = "Merry Christmas from Don Caleb Legacy 🎄";
const shareText = "Spread the joy of Christmas! Send this special greeting to your family and friends.";

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: shareTitle,
    text: shareText,
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      shareStatus.textContent = "Thank you for sharing the Christmas joy!";
    } catch (error) {
      if (error && error.name !== "AbortError") {
        shareStatus.textContent = "Sharing is unavailable here. You can copy the link instead.";
      }
    }
  } else {
    await copyLink();
  }
});

async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    shareStatus.textContent = "Greeting link copied. Send it to your family and friends!";
    copyButton.textContent = "Link copied ✓";
  } catch (error) {
    shareStatus.textContent = "Please copy the website address from your browser and share it.";
  }
}

copyButton.addEventListener("click", copyLink);
