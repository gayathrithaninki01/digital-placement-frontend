const jobs = [

    {
        id: 1,

        title: "Junior Software Developer",

        company: "TechNova Solutions",

        category: "Software Development",

        type: "Full Time",

        location: "Hyderabad",

        salary: "5 - 8 LPA",

        experience: "0 - 2 Years",

        skills: [
            "Java",
            "JavaScript",
            "SQL"
        ],

        description:
            "Work with the development team to design, build and maintain scalable software applications.",

        requirements: [
            "Strong programming fundamentals",
            "Knowledge of Java or JavaScript",
            "Basic database knowledge",
            "Good problem solving skills"
        ]

    },


    {

        id: 2,

        title: "Frontend Developer",

        company: "PixelWorks",

        category: "Web Development",

        type: "Full Time",

        location: "Bangalore",

        salary: "6 - 10 LPA",

        experience: "0 - 2 Years",

        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React"
        ],

        description:
            "Create responsive and user-friendly web interfaces while working closely with designers and backend developers.",

        requirements: [
            "Strong HTML and CSS knowledge",
            "JavaScript fundamentals",
            "React knowledge preferred",
            "Understanding of responsive design"
        ]

    },


    {

        id: 3,

        title: "AI & Machine Learning Intern",

        company: "InnovateAI Labs",

        category: "AI & ML",

        type: "Internship",

        location: "Remote",

        salary: "₹20,000 / Month",

        experience: "Fresher",

        skills: [
            "Python",
            "Machine Learning",
            "Pandas"
        ],

        description:
            "Assist the AI team in developing machine learning models and data processing pipelines.",

        requirements: [
            "Python programming",
            "Basic machine learning",
            "Knowledge of Pandas and NumPy",
            "Good analytical skills"
        ]

    },


    {

        id: 4,

        title: "Data Analyst",

        company: "DataSphere Technologies",

        category: "Data Science",

        type: "Full Time",

        location: "Chennai",

        salary: "5 - 9 LPA",

        experience: "0 - 2 Years",

        skills: [
            "Python",
            "SQL",
            "Excel",
            "Power BI"
        ],

        description:
            "Analyze business data and generate insights that support strategic decision making.",

        requirements: [
            "SQL knowledge",
            "Python basics",
            "Data visualization",
            "Analytical thinking"
        ]

    },


    {

        id: 5,

        title: "Flutter Developer Intern",

        company: "AppSphere",

        category: "Mobile Development",

        type: "Internship",

        location: "Hyderabad",

        salary: "₹15,000 / Month",

        experience: "Fresher",

        skills: [
            "Flutter",
            "Dart",
            "Firebase"
        ],

        description:
            "Develop and test cross-platform mobile applications using Flutter.",

        requirements: [
            "Basic Flutter knowledge",
            "Dart programming",
            "Understanding of mobile UI",
            "Firebase knowledge is a plus"
        ]

    },


    {

        id: 6,

        title: "Cyber Security Associate",

        company: "SecureNet Systems",

        category: "Cyber Security",

        type: "Full Time",

        location: "Pune",

        salary: "6 - 9 LPA",

        experience: "0 - 2 Years",

        skills: [
            "Networking",
            "Linux",
            "Cyber Security"
        ],

        description:
            "Support security operations and assist with monitoring, analysis and incident response.",

        requirements: [
            "Networking fundamentals",
            "Linux basics",
            "Security concepts",
            "Analytical skills"
        ]

    }

];


function renderJobs(list, containerId) {

    const container =
        document.getElementById(containerId);


    if (!container) return;


    if (list.length === 0) {

        container.innerHTML = `
            <div class="dashboard-card">
                <h3>No jobs found</h3>
                <p>Try changing your search filters.</p>
            </div>
        `;

        return;

    }


    const savedJobs =
        JSON.parse(
            localStorage.getItem("savedJobs")
        ) || [];


    container.innerHTML =
        list.map(job => `

        <div class="job-card">

            <div class="company-mark">
                ${job.company.charAt(0)}
            </div>

            <h3>
                ${job.title}
            </h3>

            <div class="company-name">
                ${job.company}
            </div>

            <div class="job-meta">

                <span class="job-tag">
                    ${job.category}
                </span>

                <span class="job-tag">
                    ${job.type}
                </span>

                <span class="job-tag">
                    ${job.location}
                </span>

            </div>

            <div class="salary">
                ${job.salary}
            </div>

            <div class="job-actions">

                <a
                    href="job-details.html?id=${job.id}"
                    class="view-btn">

                    View Details

                </a>

                <button
                    class="save-btn"
                    onclick="toggleSaveJob(${job.id})">

                    ${
                        savedJobs.includes(job.id)
                        ? "Saved"
                        : "Save"
                    }

                </button>

            </div>

        </div>

    `).join("");

}


/* FIND JOBS PAGE */

document.addEventListener("DOMContentLoaded", function () {

    const container =
        document.getElementById("jobsContainer");


    if (!container) return;


    renderJobs(jobs, "jobsContainer");


    const search =
        document.getElementById("searchInput");

    const category =
        document.getElementById("categoryFilter");

    const type =
        document.getElementById("jobTypeFilter");


    function filterJobs() {

        const searchValue =
            search.value.toLowerCase();


        const categoryValue =
            category.value;


        const typeValue =
            type.value;


        const filtered =
            jobs.filter(job => {

                const matchesSearch =
                    job.title.toLowerCase().includes(searchValue) ||
                    job.company.toLowerCase().includes(searchValue) ||
                    job.skills.join(" ").toLowerCase().includes(searchValue);


                const matchesCategory =
                    categoryValue === "all" ||
                    job.category === categoryValue;


                const matchesType =
                    typeValue === "all" ||
                    job.type === typeValue;


                return (
                    matchesSearch &&
                    matchesCategory &&
                    matchesType
                );

            });


        renderJobs(
            filtered,
            "jobsContainer"
        );

    }


    search.addEventListener(
        "input",
        filterJobs
    );


    category.addEventListener(
        "change",
        filterJobs
    );


    type.addEventListener(
        "change",
        filterJobs
    );

});


/* SAVE JOB */

function toggleSaveJob(id) {

    let savedJobs =
        JSON.parse(
            localStorage.getItem("savedJobs")
        ) || [];


    if (savedJobs.includes(id)) {

        savedJobs =
            savedJobs.filter(
                jobId => jobId !== id
            );

    } else {

        savedJobs.push(id);

    }


    localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
    );


    location.reload();

}


/* SAVED JOBS */

function displaySavedJobs() {

    const container =
        document.getElementById(
            "savedJobsContainer"
        );


    if (!container) return;


    const savedIds =
        JSON.parse(
            localStorage.getItem("savedJobs")
        ) || [];


    const saved =
        jobs.filter(
            job => savedIds.includes(job.id)
        );


    renderJobs(
        saved,
        "savedJobsContainer"
    );

}


/* APPLICATIONS */

function applyJob(id) {

    let applications =
        JSON.parse(
            localStorage.getItem("applications")
        ) || [];


    if (applications.some(app => app.jobId === id)) {

        alert(
            "You have already applied for this job."
        );

        return;

    }


    applications.push({

        jobId: id,

        status: "Application Submitted",

        appliedAt:
            new Date().toLocaleDateString()

    });


    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );


    alert(
        "Application submitted successfully."
    );


    location.reload();

}


/* DISPLAY APPLICATIONS */

function displayAppliedJobs() {

    const container =
        document.getElementById(
            "appliedJobsContainer"
        );


    if (!container) return;


    const applications =
        JSON.parse(
            localStorage.getItem("applications")
        ) || [];


    if (applications.length === 0) {

        container.innerHTML = `

            <div class="dashboard-card">

                <h3>
                    No applications yet
                </h3>

                <p>
                    Start exploring jobs and apply
                    to opportunities that match your profile.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML =
        applications.map(application => {

            const job =
                jobs.find(
                    j => j.id === application.jobId
                );


            return `

                <div class="application-card">

                    <div>

                        <h3>
                            ${job.title}
                        </h3>

                        <p>
                            ${job.company}
                        </p>

                        <small>
                            Applied on
                            ${application.appliedAt}
                        </small>

                    </div>

                    <span class="application-status">

                        ${application.status}

                    </span>

                </div>

            `;

        }).join("");

}


/* JOB DETAILS */

document.addEventListener("DOMContentLoaded", function () {

    const container =
        document.getElementById(
            "jobDetailsContainer"
        );


    if (!container) return;


    const params =
        new URLSearchParams(
            window.location.search
        );


    const id =
        Number(params.get("id"));


    const job =
        jobs.find(
            j => j.id === id
        );


    if (!job) {

        container.innerHTML =
            "<h2>Job not found.</h2>";

        return;

    }


    container.innerHTML = `

        <div class="job-details-card">

            <div class="job-details-header">

                <div>

                    <div class="company-mark">
                        ${job.company.charAt(0)}
                    </div>

                    <span class="eyebrow">
                        ${job.category}
                    </span>

                    <h1>
                        ${job.title}
                    </h1>

                    <p>
                        ${job.company}
                    </p>

                </div>

                <div>

                    <button
                        class="primary-btn"
                        onclick="applyJob(${job.id})">

                        Apply Now

                    </button>

                </div>

            </div>


            <div class="detail-grid">

                <div class="detail-box">

                    <small>Location</small>

                    <strong>
                        ${job.location}
                    </strong>

                </div>


                <div class="detail-box">

                    <small>Salary</small>

                    <strong>
                        ${job.salary}
                    </strong>

                </div>


                <div class="detail-box">

                    <small>Experience</small>

                    <strong>
                        ${job.experience}
                    </strong>

                </div>


                <div class="detail-box">

                    <small>Job Type</small>

                    <strong>
                        ${job.type}
                    </strong>

                </div>

            </div>


            <div class="job-description">

                <h2>
                    About the Role
                </h2>

                <p>
                    ${job.description}
                </p>

            </div>


            <div class="job-description">

                <h2>
                    Required Skills
                </h2>

                <ul>

                    ${job.skills.map(
                        skill => `<li>${skill}</li>`
                    ).join("")}

                </ul>

            </div>


            <div class="job-description">

                <h2>
                    Requirements
                </h2>

                <ul>

                    ${job.requirements.map(
                        requirement =>
                        `<li>${requirement}</li>`
                    ).join("")}

                </ul>

            </div>

        </div>

    `;

});