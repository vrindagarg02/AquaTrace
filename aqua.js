// ── STATE ──────────────────────────────────────────────────────────────────
var limit = 0;
var totalUsed = 0;
var logs = [];   // array of { name, litres }

// ── SET LIMIT ──────────────────────────────────────────────────────────────
function setLimit() {
  var input = document.getElementById("limitInput").value;

  if (input === "" || input <= 0) {
    alert("Please enter a valid limit.");
    return;
  }

  limit = parseInt(input);
  document.getElementById("limitDisplay").textContent = limit;
  document.getElementById("limitMsg").textContent = "Limit set to " + limit + " litres!";

  updateBar();
}

// ── LOG ACTIVITY ───────────────────────────────────────────────────────────
function logActivity() {
  var name = "";
  var litres = 0;

  // Check if dropdown is selected
  var selected = document.getElementById("activitySelect").value;

  if (selected !== "") {
    // Split "Shower|60" into name and litres
    var parts = selected.split("|");
    name = parts[0];
    litres = parseInt(parts[1]);

  } else {
    // Use custom inputs
    name = document.getElementById("customName").value.trim();
    litres = parseInt(document.getElementById("customLitres").value);

    if (name === "" || isNaN(litres) || litres <= 0) {
      alert("Please select an activity or enter a custom name and litres.");
      return;
    }
  }

  // Add to logs array
  logs.push({ name: name, litres: litres });

  // Add to total
  totalUsed = totalUsed + litres;

  // Update the list on screen
  updateLogList();

  // Update progress bar
  updateBar();

  // Reset inputs
  document.getElementById("activitySelect").value = "";
  document.getElementById("customName").value = "";
  document.getElementById("customLitres").value = "";
}

// ── UPDATE LOG LIST ────────────────────────────────────────────────────────
function updateLogList() {
  var list = document.getElementById("logList");

  // Clear the list
  list.innerHTML = "";

  if (logs.length === 0) {
    list.innerHTML = "<li>No activities logged yet.</li>";
    return;
  }

  // Loop through logs array and create a <li> for each
  for (var i = 0; i < logs.length; i++) {
    var item = document.createElement("li");
    item.textContent = logs[i].name + " — " + logs[i].litres + " L";
    list.appendChild(item);
  }
}

// ── UPDATE PROGRESS BAR ────────────────────────────────────────────────────
function updateBar() {
  // Update the used display
  document.getElementById("usedDisplay").textContent = totalUsed;

  var barFill = document.getElementById("barFill");
  var statusMsg = document.getElementById("statusMsg");

  if (limit === 0) {
    statusMsg.textContent = "⚠️ Please set a daily limit first.";
    statusMsg.style.color = "orange";
    return;
  }

  // Calculate percentage
  var percent = (totalUsed / limit) * 100;

  // Cap at 100% visually
  if (percent > 100) {
    percent = 100;
  }

  // Set bar width
  barFill.style.width = percent + "%";

  // Change bar colour and message based on usage
  if (totalUsed > limit) {
    barFill.style.backgroundColor = "#c0392b";
    statusMsg.textContent = "🚨 Limit exceeded! Used " + totalUsed + "L out of " + limit + "L.";
    statusMsg.style.color = "red";

  } else if (percent >= 75) {
    barFill.style.backgroundColor = "#e67e22";
    statusMsg.textContent = "⚠️ Warning! You've used " + Math.round(percent) + "% of your limit.";
    statusMsg.style.color = "orange";

  } else {
    barFill.style.backgroundColor = "#4a7a4a";
    statusMsg.textContent = "✅ Good! " + (limit - totalUsed) + "L remaining.";
    statusMsg.style.color = "green";
  }
}

// ── CLEAR LOG ──────────────────────────────────────────────────────────────
function clearLog() {
  var confirm = window.confirm("Clear all logs and reset usage to 0?");

  if (confirm) {
    logs = [];
    totalUsed = 0;
    updateLogList();
    updateBar();
    document.getElementById("usedDisplay").textContent = 0;
  }
}