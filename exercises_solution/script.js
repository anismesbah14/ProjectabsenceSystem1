(function () {
  const SESS = 6, PART = 6;
  const tbody = document.getElementById("tbody");
  const storageKey = "attend_data_v1";

  const demo = [
    { id: "31780801", lname: "Ahmed", fname: "Sara", email: "sara@example.com", sessions: [1,1,1,1,1,1], parts: [1,1,1,1,1,1] },
    { id: "31780802", lname: "Ali", fname: "Yacine", email: "ali@example.com", sessions: [1,0,1,0,1,0], parts: [0,1,0,0,1,0] }
  ];

  function load() {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : demo.slice();
  }

  function save(data) {
    localStorage.setItem(storageKey, JSON.stringify(data));
  }

  let data = load();

  function buildRow(student) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="small id">${student.id}</td>
      <td class="small lname">${escapeHtml(student.lname)}</td>
      <td class="small fname">${escapeHtml(student.fname)}</td>
      ${Array.from({ length: SESS }).map((_, i) =>
        `<td><input type="checkbox" data-type="sess" data-i="${i}" ${student.sessions[i] ? "checked" : ""}></td>`
      ).join("")}
      ${Array.from({ length: PART }).map((_, i) =>
        `<td><input type="checkbox" data-type="part" data-i="${i}" ${student.parts[i] ? "checked" : ""}></td>`
      ).join("")}
      <td class="abs small"></td>
      <td class="part small"></td>
      <td class="msg small"></td>
    `;

    tr.addEventListener("change", updateAll);
    return tr;
  }

  function render() {
    tbody.innerHTML = "";
    data.forEach((s) => tbody.appendChild(buildRow(s)));
    updateAll();
  }

  function updateAll() {
    const rows = [...tbody.querySelectorAll("tr")];

    rows.forEach((tr) => {
      const sessChecks = [...tr.querySelectorAll('input[data-type="sess"]')];
      const partChecks = [...tr.querySelectorAll('input[data-type="part"]')];

      const abs = sessChecks.filter((c) => !c.checked).length;
      const part = partChecks.filter((c) => c.checked).length;

      tr.querySelector(".abs").textContent = abs;
      tr.querySelector(".part").textContent = part;

      const msgCell = tr.querySelector(".msg");
      if (abs < 3 && part >= 4) msgCell.textContent = "Good attendance — Excellent participation";
      else if (abs < 5 && part < 4) msgCell.textContent = "Low attendance — Please participate more";
      else if (abs >= 5) msgCell.textContent = "Excluded";
      else msgCell.textContent = "";

      tr.classList.remove("row-good", "row-warn", "row-bad");
      if (abs < 3) tr.classList.add("row-good");
      else if (abs <= 4) tr.classList.add("row-warn");
      else tr.classList.add("row-bad");

      const id = tr.querySelector(".id").textContent;
      const student = data.find((s) => s.id === id);
      if (student) {
        student.sessions = sessChecks.map((c) => (c.checked ? 1 : 0));
        student.parts = partChecks.map((c) => (c.checked ? 1 : 0));
      }
    });

    save(data);
  }

  document.getElementById("form").addEventListener("submit", function (ev) {
    ev.preventDefault();

    const sid = document.getElementById("sid").value.trim();
    const lname = document.getElementById("lname").value.trim();
    const fname = document.getElementById("fname").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!/^[0-9]+$/.test(sid)) { alert("ID must be numeric"); return; }
    if (!lname || !fname) { alert("Last name and First name required"); return; }
    if (data.some((s) => s.id === sid)) { alert("This ID already exists"); return; }

    data.push({
      id: sid,
      lname,
      fname,
      email,
      sessions: Array(SESS).fill(0),
      parts: Array(PART).fill(0),
    });

    save(data);
    render();
    this.reset();
  });

  document.getElementById("clearAll").addEventListener("click", function () {
    if (confirm("Clear all data?")) {
      data = [];
      save(data);
      render();
    }
  });

  document.getElementById("search").addEventListener("input", function () {
    const q = this.value.trim().toLowerCase();
    [...tbody.querySelectorAll("tr")].forEach((tr) => {
      const last = tr.querySelector(".lname").textContent.toLowerCase();
      const first = tr.querySelector(".fname").textContent.toLowerCase();
      tr.style.display = last.includes(q) || first.includes(q) ? "" : "none";
    });
  });

  document.getElementById("sortAbs").addEventListener("click", function () {
    data.sort(
      (a, b) =>
        a.sessions.filter((x) => x == 0).length -
        b.sessions.filter((x) => x == 0).length
    );
    save(data);
    render();
  });

  document.getElementById("sortPart").addEventListener("click", function () {
    data.sort(
      (a, b) =>
        b.parts.reduce((s, x) => s + x, 0) -
        a.parts.reduce((s, x) => s + x, 0)
    );
    save(data);
    render();
  });

  document.getElementById("highlightGood").addEventListener("click", function () {
    [...tbody.querySelectorAll("tr")].forEach((tr) => {
      const abs = parseInt(tr.querySelector(".abs").textContent);
      if (abs < 3) tr.style.outline = "3px solid rgba(99, 101, 241, 0.73)";
    });
  });

  document.getElementById("resetColors").addEventListener("click", function () {
    [...tbody.querySelectorAll("tr")].forEach((tr) => (tr.style.outline = ""));
    updateAll();
  });

  let chart = null;
  const modal = document.getElementById("modal");

  document.getElementById("showReport").addEventListener("click", openModal);
  document.getElementById("closeModal").addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  function openModal() {
    const total = data.length || 1;
    const present = data.filter((s) => s.sessions.some((x) => x == 1)).length;
    const participated = data.filter((s) => s.parts.some((x) => x == 1)).length;

    const ctx = document.getElementById("chart").getContext("2d");
    if (chart) chart.destroy();

    chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Total", "Present", "Participated"],
        datasets: [
          {
            label: "Students",
            data: [total, present, participated],
            backgroundColor: ["#93c5fd", "#60a5fa", "#818cf8"],
          },
        ],
      },
      options: { responsive: true, plugins: { legend: { display: false } } },
    });

    modal.classList.add("open");
  }

  function closeModal() {
    modal.classList.remove("open");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch] || ch));
  }

  render();
})();
