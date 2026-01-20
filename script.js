function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.style.display = "none");
    document.getElementById(id).style.display = "block";
}
function signup() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("password").value;
    var con = document.getElementById("confirm").value;
    localStorage.setItem("email", email);
    localStorage.setItem("password", pass);
    alert("Signup successful!");
    showPage("login");
}
function login() {
    var email = document.getElementById("loginEmail").value;
    var pass = document.getElementById("loginPassword").value;
    var savedEmail = localStorage.getItem("email");
    var savedPass = localStorage.getItem("password");
    if (email == savedEmail && pass == savedPass) {
        alert("Login successful!");
        showPage("home");
    } else {
        alert("Invalid email or password");
    }
}
function logout() {
    alert("Logged out");
    showPage("login");
}
function bookAppointment(e) {
    e.preventDefault();
    alert("Appointment booked successfully!");
}
function contact() {
    alert("Message sent successfully!");
}
