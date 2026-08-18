document.addEventListener("DOMContentLoaded", function () {

    const signupForm = document.getElementById("signupForm");

    const loginForm = document.getElementById("loginForm");


    /* SIGNUP */

    if (signupForm) {

        signupForm.addEventListener("submit", function (e) {

            e.preventDefault();


            const firstName =
                document.getElementById("firstName").value.trim();

            const lastName =
                document.getElementById("lastName").value.trim();

            const email =
                document.getElementById("signupEmail").value.trim();

            const phone =
                document.getElementById("phone").value.trim();

            const password =
                document.getElementById("signupPassword").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;


            if (password !== confirmPassword) {

                alert("Passwords do not match.");

                return;

            }


            const users =
                JSON.parse(localStorage.getItem("users")) || [];


            const existingUser =
                users.find(user => user.email === email);


            if (existingUser) {

                alert("An account with this email already exists.");

                return;

            }


            const newUser = {

                id: Date.now(),

                firstName,

                lastName,

                email,

                phone,

                password,

                profileCompleted: false,

                profile: {}

            };


            users.push(newUser);


            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );


            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(newUser)
            );


            alert(
                "Account created successfully. Complete your profile."
            );


            window.location.href = "profile.html";

        });

    }


    /* LOGIN */

    if (loginForm) {

        loginForm.addEventListener("submit", function (e) {

            e.preventDefault();


            const email =
                document.getElementById("loginEmail").value.trim();

            const password =
                document.getElementById("loginPassword").value;


            const users =
                JSON.parse(localStorage.getItem("users")) || [];


            const user =
                users.find(
                    u =>
                        u.email === email &&
                        u.password === password
                );


            if (!user) {

                alert(
                    "Invalid email or password."
                );

                return;

            }


            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(user)
            );


            window.location.href = "dashboard.html";

        });

    }

});