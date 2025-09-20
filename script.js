document.getElementById("submitQuiz").addEventListener("click", function () {
  let answer = document.querySelector("input[name='q1']:checked");
  let result = document.getElementById("result");

  if (!answer) {
    result.textContent = "Please select an answer!";
    result.style.color = "blue";
    return;
  }

  if (answer.value === "c") {
    result.textContent = "Correct! Encouragement is not abuse.";
    result.style.color = "green";
  } else {
    result.textContent = "Incorrect. Try again!";
    result.style.color = "red";
  }
});
