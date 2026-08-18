document.addEventListener("DOMContentLoaded", function () {

    const form =
        document.getElementById("profileForm");


    if (!form) return;


    const user =
        JSON.parse(
            localStorage.getItem("loggedInUser")
        );


    if (!user) {

        window.location.href = "login.html";

        return;

    }


    /* LOAD EXISTING PROFILE */

    const profile =
        user.profile || {};


    Object.keys(profile).forEach(key => {

        const element =
            document.getElementById(key);

        if (element) {

            element.value = profile[key];

        }

    });


    /* SAVE PROFILE */

    form.addEventListener("submit", function (e) {

        e.preventDefault();


        const fields = [

            "qualification",
            "specialization",
            "college",
            "graduationYear",
            "cgpa",
            "programmingLanguages",
            "technologies",
            "tools",
            "otherSkills",
            "experience",
            "preferredRole",
            "projects",
            "internship",
            "location",
            "expectedSalary",
            "jobType"

        ];


        const profileData = {};


        fields.forEach(field => {

            const element =
                document.getElementById(field);

            if (element) {

                profileData[field] =
                    element.value.trim();

            }

        });


        user.profile =
            profileData;


        user.profileCompleted = true;


        /* Update current user */

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );


        /* Update users database */

        const users =
            JSON.parse(
                localStorage.getItem("users")
            ) || [];


        const index =
            users.findIndex(
                u => u.id === user.id
            );


        if (index !== -1) {

            users[index] = user;

        }


        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        alert(
            "Your professional profile has been saved."
        );


        window.location.href =
            "dashboard.html";

    });

});