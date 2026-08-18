function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem("loggedInUser")
    );

}


function logout() {

    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";

}


function toggleSidebar() {

    const sidebar =
        document.querySelector(".sidebar");

    if (sidebar) {

        sidebar.classList.toggle("open");

    }

}


function toggleProfileMenu() {

    const menu =
        document.getElementById("profileDropdown");

    if (menu) {

        menu.classList.toggle("show");

    }

}


document.addEventListener("DOMContentLoaded", function () {

    const user = getCurrentUser();


    if (!user) {

        if (
            !location.pathname.endsWith("login.html") &&
            !location.pathname.endsWith("signup.html") &&
            !location.pathname.endsWith("index.html")
        ) {

            window.location.href = "login.html";

        }

        return;

    }


    const fullName =
        `${user.firstName} ${user.lastName}`;


    const userNameElements =
        document.querySelectorAll("#userName");


    userNameElements.forEach(element => {

        element.textContent = fullName;

    });


    const welcomeName =
        document.getElementById("welcomeName");


    if (welcomeName) {

        welcomeName.textContent =
            user.firstName;

    }


    const avatars =
        document.querySelectorAll("#userAvatar");


    avatars.forEach(avatar => {

        avatar.textContent =
            user.firstName.charAt(0).toUpperCase();

    });

});