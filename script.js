
let form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let course = document.getElementById("course").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let gender = document.querySelector('input[name="gender"]:checked');

    if (mobile.length != 10 || isNaN(mobile)) {
        alert("Enter a valid 10 digit mobile number");
        return;
    }

    if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
        alert("Password must have 8 characters, one letter and one number");
        return;
    }

    if (password != confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    document.getElementById("showEmail").innerText = email;
    document.getElementById("showMobile").innerText = "+91 " + mobile;
    document.getElementById("showCourse").innerText = course;

    form.style.display = "none";
    document.getElementById("success").style.display = "block";

});

function registerAgain() {

    form.reset();

    form.style.display = "block";
    document.getElementById("success").style.display = "none";

}
