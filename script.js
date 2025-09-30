function calculateAttendance() {
  const attended = parseInt(document.getElementById("attended").value);
  const total = parseInt(document.getElementById("total").value);
  const resultDiv = document.getElementById("result");

  if (isNaN(attended) || isNaN(total) || attended > total || attended < 0 || total <= 0) {
    resultDiv.innerHTML = "<p style='color:red;'>Please enter valid numbers.</p>";
    return;
  }

  // Function to calculate required classes for target percentage
  function requiredClasses(targetPercent) {
    let numerator = (targetPercent / 100) * total - attended;
    let denominator = 1 - (targetPercent / 100);
    let needed = Math.ceil(numerator / denominator);
    return needed > 0 ? needed : 0;       
  }

  let currentPercent = (attended / total * 100).toFixed(2);

  let res = `
    <p>Current Attendance: ${currentPercent}%</p>
    <p>Classes required for 75%: ${requiredClasses(75)}</p>
    <p>Classes required for 80%: ${requiredClasses(80)}</p>
    <p>Classes required for 85%: ${requiredClasses(85)}</p>
  `;

  if (currentPercent >= 75) {
    res += `<p style="color:green;">✅You are safe! Attendance is above 75%.Current attendence % is ${currentPercent}</p>`;
  } else {
    res += `<p style="color:red;">⚠️Warning: You need ${requiredClasses(75)} classes to reach 75%.Current attendence % is ${currentPercent}</p>`;
  }

  resultDiv.innerHTML = res;
}
