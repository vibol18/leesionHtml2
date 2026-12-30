  const Users = [
        {
            username: "alice_w",
            password: "Password123!",
            email: "alice@gmail.com"
        },
        {
            username: "bob_m",
            password: "Password123!",
            email: "bob@gmail.com"
        },
        {
            username: "charlie_k",
            password: "Password123!",
            email: "charl@gmail.com"
        },
        {
            username: "diana_p",
            password: "Password123!",
            email: "diana@gmail.com"
        },
        {
            username: "evan_r",
            password: "Password123!",
            email: "evan@gmail.com"
        }
    ];

    const msg = document.getElementById("message");
    const login_form = document.getElementById("login-form");

    // SHOW / HIDE PASSWORD
    document.getElementById("togglePassword").addEventListener("click", function () {

        const password = document.getElementById("password");

        if (password.type === "password") {
            password.type = "text";
            this.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            password.type = "password";
            this.classList.replace("fa-eye-slash", "fa-eye");
        }

    });

    // LOGIN
    login_form.addEventListener("submit", function (e) {

        e.preventDefault();

        const usernameInput = document.getElementById("username").value.trim();
        const passInput = document.getElementById("password").value;

        const user = Users.find((u) =>
            u.username === usernameInput &&
            u.password === passInput
        );

        if (user) {

            Swal.fire({
                icon: "success",
                title: "Login Successful!",
                text: "Welcome to MOVIEX!",
                background: "#222",
                color: "#fff",
                confirmButtonColor: "#e50914"
            }).then(() => {

                window.location.href = "../page/index.html";

            });

        } else {

            Swal.fire({
                icon: "error",
                title: "Login Failed!",
                text: "Invalid username or password.",
                background: "#222",
                color: "#fff",
                confirmButtonColor: "#e50914"
            });

            msg.innerText = "Invalid username or password!";

        }

    });
