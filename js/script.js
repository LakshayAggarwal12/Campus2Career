function login() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPassword").value;

  if (email !== "" && pass !== "") {
    alert("Login Successful!");
    window.location.href = "index.html";
  } else {
    alert("Please fill all fields");
  }
}

function showCareer() {
  let q1 = document.getElementById("q1").value;
  let q2 = document.getElementById("q2").value;
  let q3 = document.getElementById("q3").value;
  let resultBox = document.getElementById("resultBox");

  if (q1 === "" || q2 === "" || q3 === "") {
    resultBox.innerHTML = "⚠️ Please answer all questions!";
    resultBox.style.color = "red";
    return;
  }

  let career = "";

  if (q1 === "web" && q2 === "design") {
    career = "✅ Recommended Career: Frontend Developer";
  }
  else if (q1 === "web" && q2 === "logic") {
    career = "✅ Recommended Career: Backend Developer";
  }
  else if (q1 === "data" && q3 === "research") {
    career = "✅ Recommended Career: Data Scientist / AI Engineer";
  }
  else if (q2 === "security") {
    career = "✅ Recommended Career: Cyber Security Engineer";
  }
  else {
    career = "✅ Recommended Career: Full Stack Developer";
  }

  resultBox.innerHTML = career;
  resultBox.style.color = "#2563eb";
}

