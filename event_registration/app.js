// Get users from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];

// Register Form
document.getElementById("registerForm").addEventListener("submit", function (e) {

    e.preventDefault();

    // Get Values
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let dob = document.getElementById("dob").value;
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();

    // ==========================
    // Full Name Validation
    // ==========================
    let namePattern = /^[A-Za-z ]+$/;

    if (!namePattern.test(fullname)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Name",
            text: "Full name should contain only letters and spaces."
        });
        return;
    }

    // ==========================
    // Email Validation
    // ==========================
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Email",
            text: "Please enter a valid email address."
        });
        return;
    }

    // ==========================
    // Duplicate Email
    // ==========================
    let exists = users.find(user => user.email.toLowerCase() === email.toLowerCase());

    if (exists) {
        Swal.fire({
            icon: "warning",
            title: "Email Already Registered",
            text: "Please use another email."
        });
        return;
    }

    // ==========================
    // Password Validation
    // ==========================
    let passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordPattern.test(password)) {

        Swal.fire({
            icon: "error",
            title: "Weak Password",
            html:
                "Password must contain:<br><br>" +
                "✔ Minimum 8 characters<br>" +
                "✔ One uppercase letter<br>" +
                "✔ One lowercase letter<br>" +
                "✔ One number<br>" +
                "✔ One special character"
        });

        return;
    }

    // ==========================
    // Confirm Password
    // ==========================
    if (password !== confirmPassword) {

        Swal.fire({
            icon: "error",
            title: "Password Mismatch",
            text: "Passwords do not match."
        });

        return;
    }

    // ==========================
    // Phone Validation
    // ==========================
    let phonePattern = /^[6-9][0-9]{9}$/;

    if (!phonePattern.test(phone)) {

        Swal.fire({
            icon: "error",
            title: "Invalid Phone Number",
            text: "Phone number must contain exactly 10 digits and start with 6, 7, 8 or 9."
        });

        return;
    }

    // ==========================
    // DOB Validation
    // ==========================
    let birthDate = new Date(dob);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    let month = today.getMonth() - birthDate.getMonth();

    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    if (age < 18) {

        Swal.fire({
            icon: "error",
            title: "Age Restriction",
            text: "You must be at least 18 years old."
        });

        return;
    }

    // ==========================
    // Address Validation
    // ==========================
    if (address.length < 10) {

        Swal.fire({
            icon: "error",
            title: "Invalid Address",
            text: "Address should contain at least 10 characters."
        });

        return;
    }

    // ==========================
    // Save User
    // ==========================
    let user = {
        fullname,
        email,
        password,
        dob,
        phone,
        address
    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    Swal.fire({
        icon: "success",
        title: "Registration Successful",
        text: "You have registered successfully!"
    }).then(() => {
        document.getElementById("registerForm").reset();
    });

});