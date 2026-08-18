// ============================================================
// DIGITAL PLACEMENT & INTERNSHIP PORTAL
// Main Frontend JavaScript
// ============================================================

// Automatically works with the backend when deployed together.
// For separate local frontend/backend development, use:
// http://localhost:5000/api
const API_URL =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
        ? "http://localhost:5000/api"
        : "/api";


// ============================================================
// COMMON FUNCTIONS
// ============================================================

// Get logged-in user token
function getToken() {
    return localStorage.getItem("placementToken");
}


// Get saved user information
function getCurrentUser() {
    const user = localStorage.getItem("placementUser");

    if (!user) {
        return null;
    }

    try {
        return JSON.parse(user);
    } catch {
        return null;
    }
}


// Save logged-in user
function saveUser(user) {
    localStorage.setItem(
        "placementUser",
        JSON.stringify(user)
    );
}


// Save authentication token
function saveToken(token) {
    localStorage.setItem(
        "placementToken",
        token
    );
}


// Logout
function logout() {
    localStorage.removeItem("placementToken");
    localStorage.removeItem("placementUser");

    window.location.href = "login.html";
}


// Check whether user is logged in
function requireLogin() {
    const token = getToken();

    if (!token) {
        window.location.href = "login.html";
        return false;
    }

    return true;
}


// API request helper
async function apiRequest(
    endpoint,
    options = {}
) {

    const token = getToken();

    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };

    if (token) {
        headers.Authorization =
            `Bearer ${token}`;
    }

    try {

        const response = await fetch(
            `${API_URL}${endpoint}`,
            {
                ...options,
                headers
            }
        );

        const data =
            await response.json();

        if (!response.ok) {

            throw new Error(
                data.message ||
                "Something went wrong"
            );
        }

        return data;

    } catch (error) {

        console.error(
            "API Error:",
            error
        );

        throw error;
    }
}


// Display message
function showMessage(
    message,
    type = "success"
) {

    let box =
        document.getElementById(
            "messageBox"
        );

    if (!box) {

        box =
            document.createElement("div");

        box.id =
            "messageBox";

        box.style.position =
            "fixed";

        box.style.top =
            "20px";

        box.style.right =
            "20px";

        box.style.zIndex =
            "9999";

        box.style.padding =
            "14px 20px";

        box.style.borderRadius =
            "8px";

        box.style.fontSize =
            "14px";

        box.style.fontWeight =
            "500";

        document.body.appendChild(box);
    }

    box.textContent = message;

    box.style.background =
        type === "error"
            ? "#dc2626"
            : "#166534";

    box.style.color =
        "#ffffff";

    box.style.display =
        "block";

    setTimeout(() => {

        box.style.display =
            "none";

    }, 3000);
}


// ============================================================
// SIGNUP
// ============================================================

async function signupUser() {

    const name =
        document
            .getElementById("name")
            ?.value.trim();

    const email =
        document
            .getElementById("email")
            ?.value.trim();

    const password =
        document
            .getElementById("password")
            ?.value;

    const confirmPassword =
        document
            .getElementById("confirmPassword")
            ?.value;


    if (!name || !email || !password) {

        showMessage(
            "Please fill all required fields.",
            "error"
        );

        return;
    }


    if (password !== confirmPassword) {

        showMessage(
            "Passwords do not match.",
            "error"
        );

        return;
    }


    if (password.length < 6) {

        showMessage(
            "Password must contain at least 6 characters.",
            "error"
        );

        return;
    }


    try {

        const data =
            await apiRequest(
                "/auth/signup",
                {
                    method: "POST",

                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );


        showMessage(
            data.message ||
            "Account created successfully."
        );


        setTimeout(() => {

            window.location.href =
                "login.html";

        }, 1500);


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// ============================================================
// LOGIN
// ============================================================

async function loginUser() {

    const email =
        document
            .getElementById("email")
            ?.value.trim();

    const password =
        document
            .getElementById("password")
            ?.value;


    if (!email || !password) {

        showMessage(
            "Please enter email and password.",
            "error"
        );

        return;
    }


    try {

        const data =
            await apiRequest(
                "/auth/login",
                {
                    method: "POST",

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );


        saveToken(data.token);

        saveUser(data.user);


        showMessage(
            "Login successful."
        );


        setTimeout(() => {

            if (
                data.user.profileCompleted
            ) {

                window.location.href =
                    "dashboard.html";

            } else {

                window.location.href =
                    "profile.html";
            }

        }, 1000);


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// ============================================================
// PROFILE
// ============================================================

async function loadProfile() {

    if (!requireLogin()) {
        return;
    }


    try {

        const user =
            await apiRequest(
                "/users/profile"
            );


        const nameInput =
            document.getElementById("name");

        const phoneInput =
            document.getElementById("phone");

        const degreeInput =
            document.getElementById("degree");

        const branchInput =
            document.getElementById("branch");

        const collegeInput =
            document.getElementById("college");

        const graduationYearInput =
            document.getElementById(
                "graduationYear"
            );

        const cgpaInput =
            document.getElementById("cgpa");

        const experienceInput =
            document.getElementById(
                "experience"
            );

        const skillsInput =
            document.getElementById(
                "skills"
            );

        const resumeInput =
            document.getElementById("resume");

        const bioInput =
            document.getElementById("bio");


        if (nameInput)
            nameInput.value =
                user.name || "";

        if (phoneInput)
            phoneInput.value =
                user.phone || "";

        if (degreeInput)
            degreeInput.value =
                user.qualification?.degree || "";

        if (branchInput)
            branchInput.value =
                user.qualification?.branch || "";

        if (collegeInput)
            collegeInput.value =
                user.qualification?.college || "";

        if (graduationYearInput)
            graduationYearInput.value =
                user.qualification?.graduationYear || "";

        if (cgpaInput)
            cgpaInput.value =
                user.qualification?.cgpa || "";

        if (experienceInput)
            experienceInput.value =
                user.experience || "";

        if (skillsInput)
            skillsInput.value =
                user.skills?.join(", ") || "";

        if (resumeInput)
            resumeInput.value =
                user.resume || "";

        if (bioInput)
            bioInput.value =
                user.bio || "";


        saveUser({
            ...getCurrentUser(),
            name: user.name,
            email: user.email,
            profileCompleted:
                user.profileCompleted
        });


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// Update profile
async function updateProfile() {

    if (!requireLogin()) {
        return;
    }


    const name =
        document
            .getElementById("name")
            ?.value.trim();

    const phone =
        document
            .getElementById("phone")
            ?.value.trim();

    const degree =
        document
            .getElementById("degree")
            ?.value.trim();

    const branch =
        document
            .getElementById("branch")
            ?.value.trim();

    const college =
        document
            .getElementById("college")
            ?.value.trim();

    const graduationYear =
        document
            .getElementById(
                "graduationYear"
            )
            ?.value.trim();

    const cgpa =
        document
            .getElementById("cgpa")
            ?.value.trim();

    const experience =
        document
            .getElementById(
                "experience"
            )
            ?.value.trim();

    const skillsValue =
        document
            .getElementById("skills")
            ?.value.trim();

    const resume =
        document
            .getElementById("resume")
            ?.value.trim();

    const bio =
        document
            .getElementById("bio")
            ?.value.trim();


    const skills =
        skillsValue
            ? skillsValue
                .split(",")
                .map(skill =>
                    skill.trim()
                )
                .filter(Boolean)
            : [];


    try {

        const data =
            await apiRequest(
                "/users/profile",
                {
                    method: "PUT",

                    body: JSON.stringify({

                        name,

                        phone,

                        qualification: {

                            degree,

                            branch,

                            college,

                            graduationYear,

                            cgpa
                        },

                        experience,

                        skills,

                        resume,

                        bio
                    })
                }
            );


        saveUser({
            ...getCurrentUser(),
            name: data.user.name,
            profileCompleted: true
        });


        showMessage(
            "Profile saved successfully."
        );


        setTimeout(() => {

            window.location.href =
                "dashboard.html";

        }, 1000);


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// ============================================================
// USER INFORMATION ON DASHBOARD
// ============================================================

function displayUserInformation() {

    const user =
        getCurrentUser();

    if (!user) {
        return;
    }


    const nameElements =
        document.querySelectorAll(
            ".user-name"
        );

    nameElements.forEach(element => {

        element.textContent =
            user.name || "User";

    });


    const emailElements =
        document.querySelectorAll(
            ".user-email"
        );

    emailElements.forEach(element => {

        element.textContent =
            user.email || "";

    });


    const profileName =
        document.getElementById(
            "profileName"
        );

    if (profileName) {

        profileName.textContent =
            user.name || "User";
    }
}


// ============================================================
// JOBS
// ============================================================

let allJobs = [];


// Load jobs
async function loadJobs() {

    try {

        allJobs =
            await apiRequest(
                "/jobs"
            );


        displayJobs(allJobs);

    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// Display jobs
function displayJobs(jobs) {

    const container =
        document.getElementById(
            "jobsContainer"
        );

    if (!container) {
        return;
    }


    container.innerHTML = "";


    if (!jobs.length) {

        container.innerHTML = `
            <div class="empty-state">
                <h3>No jobs found</h3>
                <p>New placement opportunities will appear here.</p>
            </div>
        `;

        return;
    }


    jobs.forEach(job => {

        const card =
            document.createElement("div");

        card.className =
            "job-card";


        card.innerHTML = `

            <div class="job-card-header">

                <div>

                    <h3>
                        ${escapeHTML(job.title)}
                    </h3>

                    <p class="company-name">
                        ${escapeHTML(job.company)}
                    </p>

                </div>

                <span class="job-type">
                    ${escapeHTML(job.jobType)}
                </span>

            </div>


            <div class="job-details">

                <span>
                    Location:
                    ${escapeHTML(job.location)}
                </span>

                <span>
                    Experience:
                    ${escapeHTML(job.experience)}
                </span>

                <span>
                    Salary:
                    ${escapeHTML(job.salary)}
                </span>

            </div>


            <p class="job-description">
                ${escapeHTML(
                    job.description
                )}
            </p>


            <div class="skills">

                ${
                    (job.skills || [])
                        .map(skill =>
                            `<span>${escapeHTML(skill)}</span>`
                        )
                        .join("")
                }

            </div>


            <div class="job-actions">

                <button
                    class="btn-primary"
                    onclick="applyForJob('${job._id}')"
                >
                    Apply Now
                </button>


                <button
                    class="btn-secondary"
                    onclick="saveJob('${job._id}')"
                >
                    Save Job
                </button>

            </div>
        `;


        container.appendChild(card);

    });
}


// Search jobs
function searchJobs() {

    const searchInput =
        document.getElementById(
            "jobSearch"
        );


    const categoryInput =
        document.getElementById(
            "jobCategory"
        );


    const search =
        searchInput
            ? searchInput.value
                .toLowerCase()
                .trim()
            : "";


    const category =
        categoryInput
            ? categoryInput.value
                .toLowerCase()
            : "";


    const filteredJobs =
        allJobs.filter(job => {

            const matchesSearch =

                !search ||

                job.title
                    .toLowerCase()
                    .includes(search) ||

                job.company
                    .toLowerCase()
                    .includes(search) ||

                (job.skills || [])
                    .some(skill =>
                        skill
                            .toLowerCase()
                            .includes(search)
                    );


            const matchesCategory =

                !category ||

                job.category
                    .toLowerCase()
                    .includes(category);


            return (
                matchesSearch &&
                matchesCategory
            );
        });


    displayJobs(filteredJobs);
}


// ============================================================
// APPLY FOR JOB
// ============================================================

async function applyForJob(jobId) {

    if (!requireLogin()) {
        return;
    }


    const coverLetter =
        prompt(
            "Enter a short cover letter:"
        );


    if (coverLetter === null) {
        return;
    }


    try {

        const data =
            await apiRequest(
                `/applications/${jobId}`,
                {
                    method: "POST",

                    body: JSON.stringify({
                        coverLetter
                    })
                }
            );


        showMessage(
            data.message ||
            "Application submitted successfully."
        );


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// ============================================================
// SAVED JOBS
// ============================================================

async function saveJob(jobId) {

    if (!requireLogin()) {
        return;
    }


    try {

        const data =
            await apiRequest(
                `/saved-jobs/${jobId}`,
                {
                    method: "POST"
                }
            );


        showMessage(
            data.message ||
            "Job saved successfully."
        );


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// Load saved jobs
async function loadSavedJobs() {

    if (!requireLogin()) {
        return;
    }


    try {

        const savedJobs =
            await apiRequest(
                "/saved-jobs/my"
            );


        const container =
            document.getElementById(
                "savedJobsContainer"
            );


        if (!container) {
            return;
        }


        container.innerHTML = "";


        if (!savedJobs.length) {

            container.innerHTML = `
                <div class="empty-state">

                    <h3>
                        No saved jobs
                    </h3>

                    <p>
                        Save interesting jobs
                        to view them here later.
                    </p>

                </div>
            `;

            return;
        }


        savedJobs.forEach(saved => {

            const job =
                saved.job;


            const card =
                document.createElement("div");


            card.className =
                "job-card";


            card.innerHTML = `

                <h3>
                    ${escapeHTML(job.title)}
                </h3>

                <p>
                    ${escapeHTML(job.company)}
                </p>

                <p>
                    ${escapeHTML(job.location)}
                </p>

                <p>
                    Salary:
                    ${escapeHTML(job.salary)}
                </p>


                <div class="job-actions">

                    <button
                        class="btn-primary"
                        onclick="applyForJob('${job._id}')"
                    >
                        Apply
                    </button>


                    <button
                        class="btn-danger"
                        onclick="removeSavedJob('${job._id}')"
                    >
                        Remove
                    </button>

                </div>
            `;


            container.appendChild(card);

        });


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// Remove saved job
async function removeSavedJob(jobId) {

    try {

        const data =
            await apiRequest(
                `/saved-jobs/${jobId}`,
                {
                    method: "DELETE"
                }
            );


        showMessage(
            data.message
        );


        loadSavedJobs();


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// ============================================================
// APPLICATIONS
// ============================================================

async function loadApplications() {

    if (!requireLogin()) {
        return;
    }


    try {

        const applications =
            await apiRequest(
                "/applications/my"
            );


        const container =
            document.getElementById(
                "applicationsContainer"
            );


        if (!container) {
            return;
        }


        container.innerHTML = "";


        if (!applications.length) {

            container.innerHTML = `

                <div class="empty-state">

                    <h3>
                        No applications yet
                    </h3>

                    <p>
                        Jobs you apply for
                        will appear here.
                    </p>

                </div>
            `;

            return;
        }


        applications.forEach(application => {

            const job =
                application.job;


            const card =
                document.createElement("div");


            card.className =
                "application-card";


            card.innerHTML = `

                <div>

                    <h3>
                        ${escapeHTML(job.title)}
                    </h3>

                    <p>
                        ${escapeHTML(job.company)}
                    </p>

                </div>


                <div>

                    <span class="status">
                        ${escapeHTML(
                            application.status
                        )}
                    </span>

                </div>


                <div>

                    <small>
                        Applied on:
                        ${formatDate(
                            application.createdAt
                        )}
                    </small>

                </div>
            `;


            container.appendChild(card);

        });


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// ============================================================
// FEEDBACK
// ============================================================

async function submitFeedback() {

    if (!requireLogin()) {
        return;
    }


    const rating =
        Number(
            document
                .getElementById("rating")
                ?.value
        );


    const message =
        document
            .getElementById("feedbackMessage")
            ?.value.trim();


    if (!rating || !message) {

        showMessage(
            "Please provide a rating and feedback.",
            "error"
        );

        return;
    }


    try {

        const data =
            await apiRequest(
                "/feedback",
                {
                    method: "POST",

                    body: JSON.stringify({
                        rating,
                        message
                    })
                }
            );


        showMessage(
            data.message ||
            "Feedback submitted successfully."
        );


        const form =
            document.getElementById(
                "feedbackForm"
            );


        if (form) {
            form.reset();
        }


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );
    }
}


// ============================================================
// DASHBOARD
// ============================================================

async function loadDashboard() {

    if (!requireLogin()) {
        return;
    }


    displayUserInformation();


    try {

        const [
            applications,
            savedJobs,
            jobs
        ] = await Promise.all([

            apiRequest(
                "/applications/my"
            ),

            apiRequest(
                "/saved-jobs/my"
            ),

            apiRequest(
                "/jobs"
            )
        ]);


        const totalJobs =
            document.getElementById(
                "totalJobs"
            );

        const totalApplications =
            document.getElementById(
                "totalApplications"
            );

        const totalSaved =
            document.getElementById(
                "totalSaved"
            );


        if (totalJobs) {

            totalJobs.textContent =
                jobs.length;
        }


        if (totalApplications) {

            totalApplications.textContent =
                applications.length;
        }


        if (totalSaved) {

            totalSaved.textContent =
                savedJobs.length;
        }


    } catch (error) {

        console.error(
            "Dashboard error:",
            error
        );
    }
}


// ============================================================
// PROFILE COMPLETION
// ============================================================

async function checkProfileCompletion() {

    if (!getToken()) {
        return;
    }


    try {

        const user =
            await apiRequest(
                "/users/profile"
            );


        const progressBar =
            document.getElementById(
                "profileProgress"
            );


        const progressText =
            document.getElementById(
                "profileProgressText"
            );


        let completed = 0;

        const total = 6;


        if (user.name)
            completed++;

        if (user.phone)
            completed++;

        if (
            user.qualification?.degree
        )
            completed++;

        if (
            user.qualification?.branch
        )
            completed++;

        if (user.skills?.length)
            completed++;

        if (user.experience)
            completed++;


        const percentage =
            Math.round(
                (completed / total) * 100
            );


        if (progressBar) {

            progressBar.style.width =
                `${percentage}%`;
        }


        if (progressText) {

            progressText.textContent =
                `${percentage}% Complete`;
        }


    } catch (error) {

        console.error(
            error
        );
    }
}


// ============================================================
// NAVIGATION / SIDEBAR
// ============================================================

function setupNavigation() {

    const menuButton =
        document.getElementById(
            "menuButton"
        );


    const sidebar =
        document.getElementById(
            "sidebar"
        );


    const overlay =
        document.getElementById(
            "sidebarOverlay"
        );


    if (
        menuButton &&
        sidebar
    ) {

        menuButton.addEventListener(
            "click",
            () => {

                sidebar.classList.toggle(
                    "active"
                );

                if (overlay) {

                    overlay.classList.toggle(
                        "active"
                    );
                }
            }
        );
    }


    if (overlay) {

        overlay.addEventListener(
            "click",
            () => {

                sidebar.classList.remove(
                    "active"
                );

                overlay.classList.remove(
                    "active"
                );
            }
        );
    }


    // Logout buttons

    const logoutButtons =
        document.querySelectorAll(
            ".logout-btn"
        );


    logoutButtons.forEach(button => {

        button.addEventListener(
            "click",
            logout
        );

    });
}


// ============================================================
// PROTECTED PAGE UI
// ============================================================

function setupProtectedPage() {

    const protectedPages = [

        "dashboard.html",

        "profile.html",

        "jobs.html",

        "applications.html",

        "feedback.html"
    ];


    const currentPage =
        window.location.pathname
            .split("/")
            .pop();


    if (
        protectedPages.includes(
            currentPage
        )
    ) {

        requireLogin();
    }
}


// ============================================================
// ESCAPE HTML
// Prevents unsafe HTML from API data
// ============================================================

function escapeHTML(value) {

    if (
        value === null ||
        value === undefined
    ) {

        return "";
    }


    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );
}


// ============================================================
// DATE FORMAT
// ============================================================

function formatDate(date) {

    if (!date) {
        return "N/A";
    }


    return new Date(date)
        .toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
}


// ============================================================
// AUTO INITIALIZATION
// ============================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupNavigation();

        setupProtectedPage();

        displayUserInformation();


        // Login page

        const loginForm =
            document.getElementById(
                "loginForm"
            );

        if (loginForm) {

            loginForm.addEventListener(
                "submit",
                event => {

                    event.preventDefault();

                    loginUser();
                }
            );
        }


        // Signup page

        const signupForm =
            document.getElementById(
                "signupForm"
            );

        if (signupForm) {

            signupForm.addEventListener(
                "submit",
                event => {

                    event.preventDefault();

                    signupUser();
                }
            );
        }


        // Profile page

        const profileForm =
            document.getElementById(
                "profileForm"
            );

        if (profileForm) {

            loadProfile();

            profileForm.addEventListener(
                "submit",
                event => {

                    event.preventDefault();

                    updateProfile();
                }
            );
        }


        // Jobs page

        const jobsContainer =
            document.getElementById(
                "jobsContainer"
            );

        if (jobsContainer) {

            loadJobs();
        }


        // Job search

        const jobSearch =
            document.getElementById(
                "jobSearch"
            );

        if (jobSearch) {

            jobSearch.addEventListener(
                "input",
                searchJobs
            );
        }


        const jobCategory =
            document.getElementById(
                "jobCategory"
            );

        if (jobCategory) {

            jobCategory.addEventListener(
                "change",
                searchJobs
            );
        }


        // Applications

        const applicationsContainer =
            document.getElementById(
                "applicationsContainer"
            );

        if (applicationsContainer) {

            loadApplications();
        }


        // Saved jobs

        const savedJobsContainer =
            document.getElementById(
                "savedJobsContainer"
            );

        if (savedJobsContainer) {

            loadSavedJobs();
        }


        // Feedback

        const feedbackForm =
            document.getElementById(
                "feedbackForm"
            );

        if (feedbackForm) {

            feedbackForm.addEventListener(
                "submit",
                event => {

                    event.preventDefault();

                    submitFeedback();
                }
            );
        }


        // Dashboard

        if (
            document.getElementById(
                "totalJobs"
            ) ||
            document.getElementById(
                "totalApplications"
            )
        ) {

            loadDashboard();
        }


        checkProfileCompletion();
    }
);