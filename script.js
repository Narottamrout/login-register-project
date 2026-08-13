// Show Register Form
function showRegister() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("registerBox").classList.remove("hidden");
}

// Show Login Form
function showLogin() {
    document.getElementById("registerBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}


// Register
document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("registerMessage");

    // Check password
    if (password !== confirmPassword) {
        message.innerText = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    // Save user in browser
    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    message.innerText = "Registration successful!";
    message.style.color = "green";

    // Clear form
    document.getElementById("registerForm").reset();

    // Go to login after 1 second
    setTimeout(function() {
        showLogin();
    }, 1000);
});


// Login
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let message = document.getElementById("loginMessage");

    // Get registered user
    let storedUser = localStorage.getItem("user");

    if (storedUser === null) {
        message.innerText = "No account found. Please register first.";
        message.style.color = "red";
        return;
    }

    let user = JSON.parse(storedUser);

    // Check login
    if (email === user.email && password === user.password) {

        message.innerText = "Login successful!";
        message.style.color = "green";

        alert("Welcome " + user.name + "!");

    } else {

        message.innerText = "Invalid email or password!";
        message.style.color = "red";
    }
});