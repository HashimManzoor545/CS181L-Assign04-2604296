document.getElementById("checkBtn").addEventListener("click", function() {

    // Get values from input fields
    let studentName = document.getElementById("studentName").value;
    let password = document.getElementById("passwordInput").value;

    // Select the paragraph where result will appear
    let result = document.getElementById("resultMessage");

    // Check if fields are empty
    if (studentName == "" || password == "") {

        result.innerHTML = "Please enter both your name and a password.";
        result.style.color = "red";

    }

    // Check if password is less than 8 characters
    else if (password.length < 8) {

        result.innerHTML = "Weak Password: Use at least 8 characters.";
        result.style.color = "orange";

    }

    // Check if password is 8 or more characters
    else {

        result.innerHTML = "Strong Password! Good job, " + studentName + ".";
        result.style.color = "green";

    }

});