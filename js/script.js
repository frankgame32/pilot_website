/* ================= TRAINING PACE FUNCTION ================= */
function getTrainingPace(hours) {
  if (hours <= 2) return "Training 1–2 times per week usually means slower progress.";
  if (hours <= 5) return "Training 3–5 times per week is steady and efficient.";
  return "Training 6+ times per week is accelerated and fast-track.";
}


/* ================= BUDGET IMPACT FUNCTION ================= */
function getBudgetNote(budget) {
  if (budget === "low") return "Lower budget may extend your timeline unless consistent.";
  if (budget === "medium") return "Moderate budget supports steady training.";
  return "Higher budget allows faster progress with fewer delays.";
}


/* ================= WAIT FOR PAGE LOAD ================= */
document.addEventListener("DOMContentLoaded", function () {


  /* ================= TRAINING PLAN BUILDER ================= */
  const form = document.getElementById("trainingForm");
  const output = document.getElementById("planOutput");

  if (form && output) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value || "Pilot";
      const level = document.getElementById("level").value;
      const goal = document.getElementById("goal").value;
      const hours = parseInt(document.getElementById("hours").value);
      const budget = document.getElementById("budget").value;

      const paceText = getTrainingPace(hours);
      const budgetText = getBudgetNote(budget);

      let nextStep = "";
      let goalNote = "";

      if (level === "zero") nextStep = "Start with a discovery flight and begin ground school.";
      else if (level === "student") nextStep = "Prepare for solo and cross-country requirements.";
      else if (level === "ppl") nextStep = "Begin Instrument Rating training.";
      else if (level === "instrument") nextStep = "Move into Commercial Pilot training.";
      else if (level === "commercial") nextStep = "Consider CFI to build hours.";

      if (goal === "airline")
        goalNote = "Airline eligibility typically takes 2–4 years depending on pace.";
      else if (goal === "corporate")
        goalNote = "Corporate aviation values strong IFR skills and professionalism.";
      else
        goalNote = "Personal flying allows flexible pacing and enjoyment.";

      output.innerHTML = `
        <div class="success">
          <h3>${name}, here is your suggested plan:</h3>
          <p><strong>Next Step:</strong> ${nextStep}</p>
          <p><strong>Training Pace:</strong> ${paceText}</p>
          <p><strong>Budget Impact:</strong> ${budgetText}</p>
          <p><strong>Career Insight:</strong> ${goalNote}</p>
        </div>
      `;
    });
  }


  /* ================= AIRCRAFT SYSTEMS QUIZ ================= */
  const quizForm = document.getElementById("systemsQuiz");
  const quizBox = document.getElementById("quizBox");

  if (quizForm && quizBox) {
    quizForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const a1 = (document.querySelector('input[name="q1"]:checked') || {}).value;
      const a2 = (document.querySelector('input[name="q2"]:checked') || {}).value;
      const a3 = (document.querySelector('input[name="q3"]:checked') || {}).value;

      if (!a1 || !a2 || !a3) {
        quizBox.className = "notice";
        quizBox.textContent = "Answer all questions before checking.";
        return;
      }

      let score = 0;
      if (a1 === "b") score++;
      if (a2 === "a") score++;
      if (a3 === "a") score++;

      if (score === 3) {
        quizBox.className = "success";
        quizBox.textContent = "Score: 3/3. Solid systems knowledge.";
      } else {
        quizBox.className = "notice";
        quizBox.textContent = "Score: " + score + "/3. Review POH sections and try again.";
      }
    });
  }

});