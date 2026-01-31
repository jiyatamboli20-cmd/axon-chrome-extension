document.addEventListener("DOMContentLoaded", () => {

  // Open dashboard
  document.getElementById("openMail")?.addEventListener("click", () => {
    chrome.tabs.create({
      url: "http://localhost:5173"
    });
  });

  // 👉 OPEN COMPOSE BOX
  document.getElementById("compose")?.addEventListener("click", () => {
    chrome.tabs.create({
      url: "http://localhost:5173/?compose=true"
    });
  });

  // 👉 OPEN AI SUMMARY
  document.getElementById("summary")?.addEventListener("click", () => {
    chrome.tabs.create({
      url:"http://localhost:5173"
    });
  });

});
