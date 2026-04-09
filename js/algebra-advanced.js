// ===================== 
// LOAD ADVANCED ALGEBRA TOOL UI 
// =====================
function loadAlgebraAdvancedTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h2>🔥 Advanced Algebra ULTRA PRO</h2>

    <p>
      <b>Supported Problems:</b><br><br>

      1️⃣ 2 Variable Equations:<br>
      2x + y = 5<br>
      x - y = 1<br>
      ✔ Result: x = 2, y = 1<br><br>

      2️⃣ 3 Variable Equations:<br>
      x + y + z = 6<br>
      x + y = 3<br>
      z = 3<br>
      ✔ Result: x = 1, y = 2, z = 3<br><br>

      3️⃣ Quadratic Equation:<br>
      x² + 5x + 6 = 0<br>
      ✔ Result: x = -2, -3<br><br>

      4️⃣ Graph Plotting:<br>
      y = 2x + 1<br>
      ✔ Graph plotted 📈<br><br>

      5️⃣ Factorization & Expansion supported ✔
    </p>

    <hr>

    <button onclick="loadSimultaneousUI()">2 Variable</button>
    <button onclick="load3VarUI()">3 Variable</button>
    <button onclick="loadQuadraticUI()">Quadratic</button>
    <button onclick="loadGraphUI()">Graph</button>
    <button onclick="loadFactorizationTool()">Factorization</button>
    <button onclick="loadExpansionTool()">Expansion</button>

    <div id="algebra-sub-tool" style="margin-top:20px;"></div>
  `;
}

// =====================
// OCR (IMAGE → TEXT)
// =====================
function readAdvancedImage() {
  const file = document.getElementById("advImageInput").files[0];
  if (!file) return alert("Select image first!");

  alert("OCR coming soon! Please type equations manually.");
}

// =====================
// SOLVE SIMULTANEOUS EQUATIONS (UPGRADED)
// =====================
function loadSimultaneousUI() {
  const area = document.getElementById("algebra-sub-tool");

  area.innerHTML = `
    <h3>Simultaneous Equations Solver</h3>

    <p>
      Example:<br>
      2x + y = 5<br>
      x - y = 1<br><br>
      ✔ Result: x = 2, y = 1
    </p>

    <input type="text" id="eq1" placeholder="Enter first equation">
    <input type="text" id="eq2" placeholder="Enter second equation">

    <button onclick="solveSimultaneous()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

  // Flexible parsing
  let m1 = eq1.match(/([\-0-9]*)x([\+\-]?[0-9]*)y?=([\-0-9]+)/);
  let m2 = eq2.match(/([\-0-9]*)x([\+\-]?[0-9]*)y?=([\-0-9]+)/);

  if (!m1 || !m2) {
    document.getElementById("result").innerText =
      "❌ Invalid format! Use format like: 2x + y = 5";
    return;
  }

  let a1 = parseInt(m1[1]) || 1;
  let b1 = m1[2] ? parseInt(m1[2]) : 1;
  let c1 = parseInt(m1[3]);

  let a2 = parseInt(m2[1]) || 1;
  let b2 = m2[2] ? parseInt(m2[2]) : -1;
  let c2 = parseInt(m2[3]);

  steps.push(`Equation 1: ${a1}x + ${b1}y = ${c1}`);
  steps.push(`Equation 2: ${a2}x + ${b2}y = ${c2}`);

  // =====================
  // CRAMER RULE (FAST & CLEAN)
  // =====================
  let D = a1 * b2 - a2 * b1;
  let Dx = c1 * b2 - c2 * b1;
  let Dy = a1 * c2 - a2 * c1;

  steps.push(`<b>Step 1:</b> Use Cramer's Rule`);
  steps.push(`D = ${a1}×${b2} - ${a2}×${b1} = ${D}`);
  steps.push(`Dx = ${c1}×${b2} - ${c2}×${b1} = ${Dx}`);
  steps.push(`Dy = ${a1}×${c2} - ${a2}×${c1} = ${Dy}`);

  if (D === 0) {
    document.getElementById("result").innerText =
      "❌ No unique solution (D = 0)";
    return;
  }

  let x = Dx / D;
  let y = Dy / D;

  steps.push(`<b>Step 2:</b> Find values`);
  steps.push(`x = Dx / D = ${x}`);
  steps.push(`y = Dy / D = ${y}`);

  // =====================
  // FINAL RESULT
  // =====================
  document.getElementById("result").innerText =
    `✅ Final Answer: x = ${x}, y = ${y}`;

  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("advanced-algebra");

// =====================
// LOAD FACTORIZATION TOOL UI
// =====================
function loadFactorizationTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Factorization Tool</h3>

    <p class="info-text">
      <b>Example (Solve like this):</b><br>
      x² + 5x + 6<br><br>

      <b>✔ Result:</b> (x + 2)(x + 3)
    </p>

    <input type="text" id="factorInput" placeholder="Enter expression e.g. x^2 + 5x + 6">

    <button onclick="solveFactorization()">Factorize</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// FACTORIZATION (IMPROVED)
// =====================
function solveFactorization() {
  let expr = document.getElementById("factorInput").value.replace(/\s+/g, "");

  if (!expr) {
    alert("Enter expression!");
    return;
  }

  let steps = [];

  expr = expr.replace("x²", "x^2");

  let match = expr.match(/([\-0-9]*)x\^2([\+\-][0-9]*)x([\+\-][0-9]*)/);

  if (!match) {
    document.getElementById("result").innerText = "❌ Invalid format!";
    return;
  }

  let a = parseInt(match[1]) || 1;
  let b = parseInt(match[2]);
  let c = parseInt(match[3]);

  let ac = a * c;

  for (let i = -Math.abs(ac); i <= Math.abs(ac); i++) {
    if (i !== 0 && ac % i === 0) {
      let j = ac / i;

      if (i + j === b) {
        let result = `(x + ${i})(x + ${j})`;

        steps.push(`Numbers: ${i} and ${j}`);
        steps.push(`Final Answer: ${result}`);

        document.getElementById("result").innerText =
          "✅ Answer: " + result;

        document.getElementById("steps").innerHTML =
          "<h4>Steps:</h4>" +
          steps.map(s => `<p>${s}</p>`).join("");

        recordUsage("advanced-algebra");
        return;
      }
    }
  }

  document.getElementById("result").innerText = "❌ Cannot factorize!";
}

// =====================
// LOAD EXPANSION TOOL UI
// =====================
function loadExpansionTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Expansion Tool</h3>

    <p class="info-text">
      <b>Example (Solve like this):</b><br>
      (x+2)(x+3)<br><br>

      <b>✔ Result:</b> x² + 5x + 6
    </p>

    <input type="text" id="expandInput" placeholder="Enter expression e.g. (x+2)(x+3)">

    <button onclick="solveExpansion()">Expand</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// EXPANSION SOLVER
// =====================
function solveExpansion() {
  let expr = document.getElementById("expandInput").value.replace(/\s+/g, "");

  if (!expr) {
    alert("Enter expression!");
    return;
  }

  let match = expr.match(/\(x([\+\-][0-9]+)\)\(x([\+\-][0-9]+)\)/);

  if (!match) {
    document.getElementById("result").innerText =
      "❌ Use format like: (x+2)(x+3)";
    return;
  }

  let a = parseInt(match[1]);
  let b = parseInt(match[2]);

  let result = `x² + ${a + b}x + ${a * b}`;

  document.getElementById("result").innerText =
    "✅ Answer: " + result;

  document.getElementById("steps").innerHTML =
    "<h4>Steps:</h4>" +
    `<p>Using FOIL method</p>
     <p>x² + ${a}x + ${b}x + ${a * b}</p>
     <p>x² + ${a + b}x + ${a * b}</p>`;

  recordUsage("advanced-algebra");
}