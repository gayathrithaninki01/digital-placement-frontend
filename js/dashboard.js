document.addEventListener("DOMContentLoaded", function () {

    const user =
        JSON.parse(
            localStorage.getItem("loggedInUser")
        );


    if (!user) return;


    const jobCount =
        document.getElementById("jobCount");


    const applicationCount =
        document.getElementById(
            "applicationCount"
        );


    const savedCount =
        document.getElementById("savedCount");


    const profileCompletion =
        document.getElementById(
            "profileCompletion"
        );


    if (jobCount) {

        jobCount.textContent =
            typeof jobs !== "undefined"
            ? jobs.length
            : 0;

    }


    const applications =
        JSON.parse(
            localStorage.getItem("applications")
        ) || [];


    const savedJobs =
        JSON.parse(
            localStorage.getItem("savedJobs")
        ) || [];


    if (applicationCount) {

        applicationCount.textContent =
            applications.length;

    }


    if (savedCount) {

        savedCount.textContent =
            savedJobs.length;

    }


    let completion = 25;


    if (user.profile) {

        const values =
            Object.values(user.profile);


        const filled =
            values.filter(
                value =>
                    value &&
                    value.toString().trim() !== ""
            ).length;


        completion =
            Math.min(
                100,
                Math.round(
                    (filled / 16) * 100
                )
            );

    }


    if (profileCompletion) {

        profileCompletion.textContent =
            completion + "%";

    }


    if (
        typeof renderJobs === "function"
    ) {

        renderJobs(
            jobs.slice(0, 3),
            "recommendedJobs"
        );

    }

});