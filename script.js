function generateTimetable() {
  const daysInput = document.getElementById("days");
  const timetableContainer = document.getElementById("timetable");

  const days = parseInt(daysInput.value);

  // Validation
  if (isNaN(days) || days < 1 || days > 7) {
    alert("Please enter a number between 1 and 7");
    return;
  }

  timetableContainer.innerHTML = "";

  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");

  // ===== HEADER ROW =====
  const headerRow = document.createElement("tr");
  headerRow.innerHTML = "<th>Time / Day</th>";

  for (let i = 1; i <= days; i++) {
    headerRow.innerHTML += `<th>Day ${i}</th>`;
  }

  thead.appendChild(headerRow);

  // ===== TIME SLOTS =====
  const timeSlots = [
    "8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM",
    "1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"
  ];

  timeSlots.forEach((time, rowIndex) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td class="time-col">${time}</td>`;

    for (let col = 0; col < days; col++) {
      const cell = document.createElement("td");
      const input = document.createElement("input");

      input.type = "text";
      input.placeholder = "Subject";

      // Load saved data
      const saved = localStorage.getItem(`cell-${rowIndex}-${col}`);
      if (saved) input.value = saved;

      // Save + colorize
      input.addEventListener("input", () => {
        localStorage.setItem(`cell-${rowIndex}-${col}`, input.value);
        applySubjectColor(input);
      });

      applySubjectColor(input);
      cell.appendChild(input);
      row.appendChild(cell);
    }

    tbody.appendChild(row);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  timetableContainer.appendChild(table);

  timetableContainer.scrollIntoView({ behavior: "smooth" });
}

// 🎨 Color subjects automatically
function applySubjectColor(input) {
  const colors = [
    "#ffd6e0", "#d0f4de", "#cdb4db", "#fff1b6",
    "#a0c4ff", "#ffadad", "#bde0fe"
  ];

  let hash = 0;
  for (let i = 0; i < input.value.length; i++) {
    hash = input.value.charCodeAt(i) + ((hash << 5) - hash);
  }

  const color = colors[Math.abs(hash) % colors.length];
  input.style.background = input.value ? color : "white";
}

// 📥 Download PDF
async function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const timetable = document.getElementById("timetable");

  if (timetable.innerHTML.trim() === "") {
    alert("Please generate a timetable first!");
    return;
  }

  const canvas = await html2canvas(timetable, { scale: 2 });
  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("landscape", "mm", "a4");
  const imgWidth = 280;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
  pdf.save("Timetable.pdf");
}

// 🧹 Clear timetable
function clearTimetable() {
  localStorage.clear();
  document.getElementById("timetable").innerHTML = "";
}
