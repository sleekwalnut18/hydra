function login() {
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();
        let errorMsg = document.getElementById("errorMsg");
        let successMsg = document.getElementById("successMsg");

        // Simple front-end validation (replace with real backend check)
        if (email === "" || password === "") {
            errorMsg.textContent = "Please fill in all fields.";
            errorMsg.style.display = "block";
            successMsg.style.display = "none";
            return;
        }

        // Example static login check
        if (email === "admin" && password === "123456") {
            successMsg.style.display = "block";
            errorMsg.style.display = "none";
        } else {
            errorMsg.textContent = "Invalid email or password.";
            errorMsg.style.display = "block";
            successMsg.style.display = "none";
        }
    }