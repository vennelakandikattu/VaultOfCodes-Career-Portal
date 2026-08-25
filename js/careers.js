// ==========================================
// SAMPLE OPPORTUNITY DATA
// ==========================================

const API_URL =
    "https://script.googleusercontent.com/macros/echo?user_content_key=AUkAhnSnxbhNDX59Ib-7oVrJhKKaWcbk97ljXEmCubBLR3aNb8ktK5WzX-wB6Yqj1UOOIiB78nUTePdz5qBPycCpYfJv-Qep4SBKt_a0iudNKbBV-uAqnGhUaKRUcTiT1dKMBRXwYpUPrhzo9_LZNl_0K1aLAjd1qVFwmxM3oJFpYcqR8nLYOKnlSe4BzM11O4diUIpIEJR5hGTlfgA-EEJwHuoWX9Y3M99poQtoVzLetpgjyQsIG06_CrGqcGgE8z-dKY7Jhn3HnpOVlL9OuQxxgEY9XBDesw&lib=M7LbZK7gLAEQeK-WmkkF-7b8Ms0zKp9nj";

let opportunities = [];


// ==========================================
// DOM ELEMENTS
// ==========================================

const opportunitiesGrid =
    document.getElementById("opportunitiesGrid");

const searchInput =
    document.getElementById("searchInput");

const departmentFilter =
    document.getElementById("departmentFilter");

const workModeFilter =
    document.getElementById("workModeFilter");

const locationFilter =
    document.getElementById("locationFilter");

const resultsCount =
    document.getElementById("resultsCount");

const clearFilters =
    document.getElementById("clearFilters");

const emptyClearButton =
    document.getElementById("emptyClearButton");

const loadingState =
    document.getElementById("loadingState");

const emptyState =
    document.getElementById("emptyState");

const errorState =
    document.getElementById("errorState");

const retryButton =
    document.getElementById("retryButton");
    retryButton.addEventListener(
    "click",
    loadOpportunities
);

const typeTabs =
    document.querySelectorAll(".type-tab");


// ==========================================
// CURRENT FILTER
// ==========================================

let selectedType = "all";

// ==========================================
// RECENTLY ADDED CHECK
// ==========================================

function isRecentlyAdded(dateValue) {

    if (!dateValue) {
        return false;
    }


    const postedDate =
        new Date(dateValue);


    if (
        isNaN(
            postedDate.getTime()
        )
    ) {
        return false;
    }


    const today =
        new Date();


    const difference =
        today - postedDate;


    const days =
        difference /
        (1000 * 60 * 60 * 24);


    return (
        days >= 0 &&
        days <= 7
    );

}
// ==========================================
// DISPLAY OPPORTUNITIES
// ==========================================

function displayOpportunities(data) {

    opportunitiesGrid.innerHTML = "";

    resultsCount.textContent = data.length;

    // Hide states
    emptyState.style.display = "none";
    errorState.style.display = "none";
    loadingState.style.display = "none";


    // If there are no results
    if (data.length === 0) {

        opportunitiesGrid.style.display = "none";

        emptyState.style.display = "block";

        return;
    }


    opportunitiesGrid.style.display = "grid";


    // Create each card

    data.forEach(opportunity => {

        const card =
            document.createElement("article");

        card.className =
            "opportunity-card";


        card.innerHTML = `

            <div class="opportunity-top">

    <div>

        <div class="opportunity-badges">

            ${
                opportunity.featured
                    ? `
                        <span class="featured-badge">
                            ⭐ Featured
                        </span>
                      `
                    : ""
            }

            ${
                isRecentlyAdded(
                    opportunity.postedDate
                )
                    ? `
                        <span class="recent-badge">
                            ✨ New
                        </span>
                      `
                    : ""
            }

        </div>


        <h3 class="opportunity-title">
            ${opportunity.title}
        </h3>


        <div class="opportunity-department">
            ${opportunity.department}
        </div>

    </div>


    <span class="opportunity-type">
        ${opportunity.type}
    </span>

</div>


            <p class="opportunity-description">
                ${opportunity.description}
            </p>


            <div class="opportunity-meta">

                <div class="meta-item">

                    <span class="meta-label">
                        Location
                    </span>

                    <span class="meta-value">
                        📍 ${opportunity.location}
                    </span>

                </div>


                <div class="meta-item">

                    <span class="meta-label">
                        Work Mode
                    </span>

                    <span class="meta-value">
                        🌐 ${opportunity.workMode}
                    </span>

                </div>


                <div class="meta-item">

                    <span class="meta-label">
                        Experience
                    </span>

                    <span class="meta-value">
                        🎓 ${opportunity.experience}
                    </span>

                </div>


                <div class="meta-item">

                    <span class="meta-label">
                        Duration
                    </span>

                    <span class="meta-value">
                        ⏱ ${opportunity.duration}
                    </span>

                </div>

            </div>


            <div class="skills-container">

                ${opportunity.skills.map(skill => `
                    <span class="skill-tag">
                        ${skill}
                    </span>
                `).join("")}

            </div>


            <div class="opportunity-footer">

                <div class="deadline">

                    Deadline:
                    <strong>
                        ${opportunity.deadline}
                    </strong>

                </div>


                <div class="card-buttons">

                    <button
                        class="details-button"
                        onclick="viewOpportunity(${opportunity.id})">

                        View Details

                    </button>


                    <a
                        href="${opportunity.applyLink}"
                        target="_blank"
                        class="apply-button">

                        Apply Now

                    </a>

                </div>

            </div>

        `;


        opportunitiesGrid.appendChild(card);

    });

}


// ==========================================
// FILTER OPPORTUNITIES
// ==========================================

function filterOpportunities() {

    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();


    const department =
        departmentFilter.value;


    const workMode =
        workModeFilter.value;


    const location =
        locationFilter.value;


    const filtered =
        opportunities.filter(opportunity => {


            // Type filter

            const matchesType =
                selectedType === "all" ||
                opportunity.type === selectedType;


            // Department filter

            const matchesDepartment =
                department === "all" ||
                opportunity.department === department;


            // Work mode filter

            const matchesWorkMode =
                workMode === "all" ||
                opportunity.workMode === workMode;


            // Location filter

            const matchesLocation =
                location === "all" ||
                opportunity.location === location;


            // Search

            const searchableText = (

                opportunity.title +
                " " +
                opportunity.department +
                " " +
                opportunity.skills.join(" ") +
                " " +
                opportunity.description

            ).toLowerCase();


            const matchesSearch =
                searchableText.includes(searchTerm);


            return (
                matchesType &&
                matchesDepartment &&
                matchesWorkMode &&
                matchesLocation &&
                matchesSearch
            );

        });


    displayOpportunities(filtered);

}


// ==========================================
// TYPE TAB EVENTS
// ==========================================

typeTabs.forEach(tab => {

    tab.addEventListener("click", () => {


        // Remove active class

        typeTabs.forEach(item => {
            item.classList.remove("active");
        });


        // Activate clicked tab

        tab.classList.add("active");


        // Get selected type

        selectedType =
            tab.dataset.type;


        filterOpportunities();

    });

});


// ==========================================
// SEARCH EVENT
// ==========================================

searchInput.addEventListener(
    "input",
    filterOpportunities
);


// ==========================================
// FILTER EVENTS
// ==========================================

departmentFilter.addEventListener(
    "change",
    filterOpportunities
);

workModeFilter.addEventListener(
    "change",
    filterOpportunities
);

locationFilter.addEventListener(
    "change",
    filterOpportunities
);


// ==========================================
// CLEAR FILTERS
// ==========================================

function resetFilters() {

    searchInput.value = "";

    departmentFilter.value = "all";

    workModeFilter.value = "all";

    locationFilter.value = "all";

    selectedType = "all";


    typeTabs.forEach(tab => {

        tab.classList.remove("active");

        if (tab.dataset.type === "all") {
            tab.classList.add("active");
        }

    });


    filterOpportunities();

}


clearFilters.addEventListener(
    "click",
    resetFilters
);


emptyClearButton.addEventListener(
    "click",
    resetFilters
);


// ==========================================
// VIEW OPPORTUNITY
// ==========================================

function viewOpportunity(id) {

    const opportunity =
        opportunities.find(
            item => item.id === id
        );


    if (!opportunity) {
        return;
    }


    // Fill modal information

    document.getElementById("modalType")
        .textContent = opportunity.type;


    document.getElementById("modalTitle")
        .textContent = opportunity.title;


    document.getElementById("modalDepartment")
        .textContent = opportunity.department;


    document.getElementById("modalLocation")
        .textContent = opportunity.location;


    document.getElementById("modalWorkMode")
        .textContent = opportunity.workMode;


    document.getElementById("modalExperience")
        .textContent = opportunity.experience;


    document.getElementById("modalDuration")
        .textContent = opportunity.duration;


    document.getElementById("modalDescription")
        .textContent = opportunity.description;


    document.getElementById("modalDeadline")
        .textContent = opportunity.deadline;


    // Skills

    const modalSkills =
        document.getElementById("modalSkills");


    modalSkills.innerHTML = "";


    opportunity.skills.forEach(skill => {

        const skillElement =
            document.createElement("span");

        skillElement.className =
            "modal-skill";

        skillElement.textContent =
            skill;

        modalSkills.appendChild(
            skillElement
        );

    });


    // Application link

    document.getElementById("modalApply")
        .href = opportunity.applyLink;


    // Open modal

    document.getElementById(
        "opportunityModal"
    ).classList.add("active");


    // Prevent background scrolling

    document.body.style.overflow = "hidden";

}
// ==========================================
// MODAL CONTROLS
// ==========================================

const opportunityModal =
    document.getElementById(
        "opportunityModal"
    );


const modalClose =
    document.getElementById(
        "modalClose"
    );


// Close modal

function closeModal() {

    opportunityModal.classList.remove(
        "active"
    );

    document.body.style.overflow = "";

}


modalClose.addEventListener(
    "click",
    closeModal
);


// Close when clicking outside modal

opportunityModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            opportunityModal
        ) {

            closeModal();

        }

    }
);


// Close with Escape key

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            opportunityModal.classList.contains(
                "active"
            )
        ) {

            closeModal();

        }

    }
);

// ==========================================
// FORMAT DEADLINE
// ==========================================

function formatDeadline(dateValue) {

    if (!dateValue) {
        return "Not specified";
    }


    const date =
        new Date(dateValue);


    if (isNaN(date.getTime())) {
        return dateValue;
    }


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}
// ==========================================
// CHECK WHETHER DEADLINE HAS PASSED
// ==========================================

function isDeadlineValid(dateValue) {

    if (!dateValue) {
        return true;
    }

    const deadline =
        new Date(dateValue);

    // Invalid date → keep opportunity visible
    if (isNaN(deadline.getTime())) {
        return true;
    }

    // Set deadline to the end of that day
    deadline.setHours(
        23,
        59,
        59,
        999
    );

    return deadline >= new Date();

}
// ==========================================
// LOAD OPPORTUNITIES FROM GOOGLE SHEETS
// ==========================================

async function loadOpportunities() {

    try {

        // Show loading state

        opportunitiesGrid.style.display = "none";

        emptyState.style.display = "none";

        errorState.style.display = "none";

        loadingState.style.display = "block";


        // Fetch Google Sheet data

        const response =
            await fetch(API_URL);


        if (!response.ok) {

            throw new Error(
                "Unable to fetch opportunities"
            );

        }


        const data =
            await response.json();


        // Convert Google Sheet data
        // into our JavaScript format

        opportunities =
            data
                .filter(item => {

                    const isActive =
                    String(item.Status)
                    .trim()
                    .toLowerCase() === "active";


                     const deadlineValid =
                    isDeadlineValid(item.Deadline);


                    return (
                        isActive &&
                        deadlineValid
                    );

                })
                .map((item, index) => ({

                    id: index + 1,

                    title: item.Title,

                    type: item.Type,

                    department:
                        item.Department,

                    location:
                        item.Location,

                    workMode:
                        item.WorkMode,

                    experience:
                        item.Experience,

                    duration:
                        item.Duration,

                    skills:
                        String(item.Skills || "")
                            .split(",")
                            .map(skill =>
                                skill.trim()
                            )
                            .filter(Boolean),

                    description:
                        item.Description,

                    deadline:
                        formatDeadline(
                            item.Deadline
                        ),

                    applyLink:
                        item.ApplyLink,
                    featured:
                        String(item.Featured)
                            .trim()
                            .toLowerCase() === "yes",

                    postedDate:
                        item.PostedDate

                }));


        // Hide loading state

        loadingState.style.display = "none";


        // Display opportunities

        filterOpportunities();


    } catch (error) {

        console.error(
            "Career API Error:",
            error
        );


        // Hide loading

        loadingState.style.display = "none";


        // Hide cards

        opportunitiesGrid.style.display =
            "none";


        // Show error

        errorState.style.display =
            "block";

    }

}
// ==========================================
// INITIALIZE CAREER PAGE
// ==========================================

loadOpportunities();