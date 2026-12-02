const state = {
    role: localStorage.getItem("sc_role") || "student",
    user: {
        name: "Student",
        branch: "",
        year: "",
        email: ""
    },

    events: [
        {
            id: 1,
            title: "AI & Future of Technology",
            category: "Workshop",
            date: "20 Sept 2026",
            time: "11:00 AM",
            venue: "Auditorium",
            org: "Tech Society",
            seats: "120/200",
            skills: "Python, AI/ML",
            status: "Approved"
        },
        {
            id: 2,
            title: "Code for Change Hackathon",
            category: "Hackathon",
            date: "25 Sept 2026",
            time: "9:00 AM",
            venue: "Main Block",
            org: "Coding Society",
            seats: "156/200",
            skills: "Java, DSA",
            status: "Approved"
        },
        {
            id: 3,
            title: "Web Development Bootcamp",
            category: "Workshop",
            date: "28 Sept 2026",
            time: "10:00 AM",
            venue: "Lab 3",
            org: "Computer Science Society",
            seats: "80/120",
            skills: "HTML, CSS, JavaScript",
            status: "Approved"
        }
    ],

    opportunities: [
        {
            id: 1,
            title: "Software Engineering Internship",
            company: "Google",
            type: "Internship",
            eligibility: "3rd & 4th Year CSE",
            skills: "Java, Python, DSA",
            deadline: "30 Sept 2026",
            external: false
        },
        {
            id: 2,
            title: "Summer Internship Program",
            company: "Microsoft",
            type: "Internship",
            eligibility: "2nd Year+",
            skills: "Programming, Problem Solving",
            deadline: "5 Oct 2026",
            external: true
        },
        {
            id: 3,
            title: "Campus Placement Drive",
            company: "Amazon",
            type: "Placement",
            eligibility: "Final Year",
            skills: "DSA, Java",
            deadline: "10 Oct 2026",
            external: false
        }
    ],

    registrations: [
        {
            eventId: 1,
            status: "Registered",
            registeredAt: "18 Sept 2026"
        }
    ],

    applications: [
        {
            opportunityId: 1,
            status: "Submitted",
            appliedAt: "18 Sept 2026",
            resume: "resume.pdf"
        }
    ],

    issues: [
        {
            id: 1024,
            type: "Certificate Issue",
            description: "Certificate for Java Workshop is not visible.",
            status: "Under Review",
            created: "18 Sept 2026"
        }
    ],

    notifications: [
        {
            text: "Your AI Workshop registration is confirmed.",
            time: "Just now"
        },
        {
            text: "New internship opportunity matches your profile.",
            time: "1 hour ago"
        },
        {
            text: "Hackathon registration closes soon.",
            time: "Today"
        }
    ]
};


// Save the selected role in local storage
function save() {
    localStorage.setItem("sc_role", state.role);
}


// Create navigation links according to the user's role
function appNav(active) {
    const common = [
        ["dashboard", "📊 Dashboard"],
        ["events", "🎯 Events"],
        ["opportunities", "💼 Opportunities"],
        ["calendar", "📅 Calendar"],
        ["notifications", "🔔 Notifications"],
        ["profile", "👤 Profile"],
        ["help", "❓ Help"]
    ];

    if (state.role === "society") {
        return [
            ["dashboard", "📊 Dashboard"],
            ["create-event", "➕ Create Event"],
            ["my-events", "🎯 My Events"],
            ["registrations", "👥 Registrations"],
            ["attendance", "▣ Attendance"],
            ["certificates", "🏆 Certificates"],
            ["analytics", "📈 Analytics"]
        ];
    }

    if (state.role === "admin") {
        return [
            ["dashboard", "📊 Dashboard"],
            ["approvals", "✓ Event Approvals"],
            ["societies", "🏢 Societies"],
            ["students", "👨‍🎓 Students"],
            ["opportunities", "💼 Opportunities"],
            ["applications", "📝 Applications"],
            ["announcements", "📢 Announcements"],
            ["issues", "🆘 Issues"],
            ["analytics", "📈 Analytics"]
        ];
    }

    return common;
}


// Create the main application layout
function shell(active, title) {
    const links = appNav(active);

    return `
        <div class="app-shell app-body">
            <aside class="sidebar">
                <div class="side-brand">
                    🎓 Smart<span>Campus</span>
                </div>

                <div class="side-group">
                    ${links.map(([id, label]) => `
                        <a
                            class="side-link ${active === id ? 'active' : ''}"
                            href="#"
                            onclick="navigate('${id}'); return false"
                        >
                            ${label}
                        </a>
                    `).join("")}
                </div>

                <div class="side-group">
                    <a
                        class="side-link"
                        href="#"
                        onclick="logout(); return false"
                    >
                        ↪ Logout
                    </a>
                </div>
            </aside>

            <section class="main-area">
                <header class="topbar">
                    <div>
                        <div class="top-title">${title}</div>
                        <div class="subhead">${roleLabel()}</div>
                    </div>

                    <div class="nav-actions">
                        <button
                            class="icon-btn"
                            onclick="navigate('notifications')"
                        >
                            🔔
                            <span class="badge">
                                ${state.notifications.length}
                            </span>
                        </button>

                        <button
                            class="avatar"
                            onclick="navigate('profile')"
                        >
                            Ritika ▾
                        </button>
                    </div>
                </header>

                <main class="content" id="view"></main>
            </section>
        </div>
    `;
}


// Return the label for the selected role
function roleLabel() {
    return state.role === "student"
        ? "Student • CSE • 3rd Year"
        : state.role === "society"
            ? "Society / Organizer"
            : "College Administrator";
}

// Navigate between different pages of the application
function navigate(page) {
    if (!document.getElementById("app")) {
        return;
    }

    const titles = {
        dashboard: "Dashboard",
        events: "Events",
        opportunities: "Opportunities",
        calendar: "Calendar",
        notifications: "Notifications",
        profile: "Profile",
        help: "Help Center",
        "event-details": "Event Details",
        register: "Event Registration",
        "opportunity-details": "Opportunity Details",
        apply: "Application Form",
        "my-applications": "My Applications",
        certificates: "My Certificates",
        resume: "Resume Builder",
        ai: "AI Recommendations",
        "my-registrations": "My Registrations",
        "report-issue": "Report an Issue",
        "my-issues": "My Issues",
        "create-event": "Create Event",
        "my-events": "My Events",
        registrations: "Registrations",
        attendance: "Attendance",
        analytics: "Analytics",
        approvals: "Event Approvals",
        societies: "Society Management",
        students: "Student Management",
        applications: "Application Management",
        announcements: "Announcements",
        issues: "Issues Management"
    };

    document.getElementById("app").innerHTML = shell(
        page,
        titles[page] || "SmartCampus"
    );

    const v = document.getElementById("view");

    const renderers = {
        dashboard: dashboardView,
        events: eventsView,
        opportunities: opportunitiesView,
        calendar: calendarView,
        notifications: notificationsView,
        profile: profileView,
        help: helpView,
        "event-details": eventDetailsView,
        register: registerView,
        "opportunity-details": opportunityDetailsView,
        apply: applyView,
        "my-applications": applicationsView,
        certificates: certificatesView,
        resume: resumeView,
        ai: aiView,
        "my-registrations": registrationsView,
        "report-issue": reportIssueView,
        "my-issues": issuesView,
        "create-event": createEventView,
        "my-events": myEventsView,
        registrations: societyRegistrationsView,
        attendance: attendanceView,
        analytics: analyticsView,
        approvals: approvalsView,
        societies: societiesView,
        students: studentsView,
        applications: adminApplicationsView,
        announcements: announcementsView,
        issues: adminIssuesView
    };

    (renderers[page] || dashboardView)(v);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Log out the user
function logout() {
    localStorage.removeItem("sc_role");
    location.href = "index.html";
}


// Display the dashboard according to the user's role
function dashboardView(v) {
    if (state.role === "society") {
        return societyDashboard(v);
    }

    if (state.role === "admin") {
        return adminDashboard(v);
    }

    v.innerHTML = `
        <div>
            <p class="eyebrow">STUDENT DASHBOARD</p>
            <h1>Good Evening, Ritika 👋</h1>
            <p class="subhead">
                Here's what's happening with your college activities.
            </p>
        </div>

        <div class="grid-4 section-block">
            <div class="stat-card">
                <div class="stat red">5</div>
                <small>Registered Events</small>
            </div>

            <div class="stat-card">
                <div class="stat">2</div>
                <small>Upcoming</small>
            </div>

            <div class="stat-card">
                <div class="stat">3</div>
                <small>Attended</small>
            </div>

            <div class="stat-card">
                <div class="stat">3</div>
                <small>Certificates</small>
            </div>
        </div>

        <div class="grid-2 section-block">
            <section>
                <div class="section-heading">
                    <h2>Upcoming Events</h2>
                    <a href="#" onclick="navigate('events');return false">
                        View All →
                    </a>
                </div>

                <div class="list">
                    ${state.events.slice(0, 2).map(e => eventMini(e)).join("")}
                </div>
            </section>

            <section>
                <div class="section-heading">
                    <h2>Recommended For You ✨</h2>
                    <a href="#" onclick="navigate('ai');return false">
                        View All →
                    </a>
                </div>

                <div class="ai-box">
                    <h2>Python & AI Workshop</h2>
                    <p class="why">
                        Recommended because you selected Python + AI/ML
                        and participated in technical workshops.
                    </p>

                    <div class="card-actions">
                        <button
                            class="btn btn-primary btn-sm"
                            onclick="navigate('events')"
                        >
                            Explore
                        </button>
                    </div>
                </div>
            </section>
        </div>

        <div class="grid-2 section-block">
            <section>
                <div class="section-heading">
                    <h2>Quick Access</h2>
                </div>

                <div class="grid-2">
                    <button
                        class="btn btn-outline"
                        onclick="navigate('my-registrations')"
                    >
                        🎯 My Registrations
                    </button>

                    <button
                        class="btn btn-outline"
                        onclick="navigate('calendar')"
                    >
                        📅 Calendar
                    </button>

                    <button
                        class="btn btn-outline"
                        onclick="navigate('certificates')"
                    >
                        🏆 Certificates
                    </button>

                    <button
                        class="btn btn-outline"
                        onclick="navigate('resume')"
                    >
                        📄 Resume Builder
                    </button>
                </div>
            </section>

            <section>
                <div class="section-heading">
                    <h2>Recent Notifications</h2>
                </div>

                <div class="notification-list">
                    ${state.notifications.slice(0, 3).map(n => `
                        <div class="notice">
                            <p>${n.text}</p>
                            <small>${n.time}</small>
                        </div>
                    `).join("")}
                </div>
            </section>
        </div>
    `;
}


// Display a small event card
function eventMini(e) {
    return `
        <div class="list-item">
            <div
                class="event-thumb"
                style="width:75px;height:60px;border-radius:7px;font-size:9px"
            >
                ${e.category.toUpperCase()}
            </div>

            <div class="grow">
                <h3>${e.title}</h3>
                <p>${e.date} • ${e.time} • ${e.venue}</p>
            </div>

            <button
                class="btn btn-outline btn-sm"
                onclick="openEvent(${e.id})"
            >
                View
            </button>
        </div>
    `;
}


// Display all available college events
function eventsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">DISCOVER</p>
            <h1>College Events</h1>
            <p class="subhead">
                Find workshops, hackathons, competitions, seminars and more.
            </p>
        </div>

        <div class="toolbar">
            <input
                class="search"
                id="eventSearch"
                oninput="filterEvents()"
                placeholder="🔍 Search events..."
            >

            <select class="select">
                <option>All Categories</option>
                <option>Workshop</option>
                <option>Hackathon</option>
                <option>Competition</option>
            </select>

            <select class="select">
                <option>All Departments</option>
                <option>CSE</option>
                <option>ECE</option>
            </select>

            <select class="select">
                <option>All Years</option>
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
            </select>
        </div>

        <div id="eventGrid" class="grid-3">
            ${state.events.map(eventCard).join("")}
        </div>
    `;
}


// Search events using the search box
function filterEvents() {
    const q = document
        .getElementById("eventSearch")
        .value
        .toLowerCase();

    const filteredEvents = state.events.filter(e =>
        (e.title + " " + e.category + " " + e.org)
            .toLowerCase()
            .includes(q)
    );

    document.getElementById("eventGrid").innerHTML =
        filteredEvents.map(eventCard).join("");
}


// Create an event card
function eventCard(e) {
    return `
        <article class="card event-card-app">
            <div class="event-thumb">
                ${e.category.toUpperCase()}
                <br>
                2026
            </div>

            <div class="body">
                <span class="tag">${e.category}</span>

                <h3>${e.title}</h3>

                <p class="meta">${e.org}</p>

                <p class="meta">
                    📅 ${e.date} • 🕐 ${e.time}
                    <br>
                    📍 ${e.venue} • 👥 ${e.seats}
                </p>

                <div class="card-actions">
                    <button
                        class="btn btn-primary btn-sm"
                        onclick="openEvent(${e.id})"
                    >
                        View Details
                    </button>

                    <button
                        class="btn btn-outline btn-sm"
                        onclick="quickRegister(${e.id})"
                    >
                        Register
                    </button>
                </div>
            </div>
        </article>
    `;
}


// Open the selected event
function openEvent(id) {
    state.selectedEvent = id;
    navigate("event-details");
}


// Display details of the selected event
function eventDetailsView(v) {
    const e = state.events.find(x =>
        x.id === state.selectedEvent
    ) || state.events[0];

    v.innerHTML = `
        <button
            class="btn btn-outline btn-sm"
            onclick="navigate('events')"
        >
            ← Back to Events
        </button>

        <div class="grid-2 section-block">
            <section class="card" style="padding:25px">
                <span class="tag">${e.category}</span>

                <h1>${e.title}</h1>

                <p class="subhead">
                    Organized by ${e.org}
                </p>

                <div class="details">
                    <div class="detail">
                        <small>Date</small>
                        <b>${e.date}</b>
                    </div>

                    <div class="detail">
                        <small>Time</small>
                        <b>${e.time}</b>
                    </div>

                    <div class="detail">
                        <small>Venue</small>
                        <b>${e.venue}</b>
                    </div>

                    <div class="detail">
                        <small>Capacity</small>
                        <b>${e.seats}</b>
                    </div>

                    <div class="detail">
                        <small>Registration Deadline</small>
                        <b>19 Sept 2026</b>
                    </div>

                    <div class="detail">
                        <small>Eligibility</small>
                        <b>CSE / Technical branches</b>
                    </div>
                </div>

                <h2 class="section-block">About the Event</h2>

                <p class="muted">
                    Join fellow students for a practical college event
                    focused on learning, participation and networking.
                    Check the eligibility and register before the deadline.
                </p>

                <h2 class="section-block">Skills / Tags</h2>

                <p>
                    <span class="tag">${e.skills}</span>
                </p>

                <div class="card-actions">
                    <button
                        class="btn btn-primary"
                        onclick="quickRegister(${e.id})"
                    >
                        Register Now
                    </button>

                    <button
                        class="btn btn-outline"
                        onclick="toast('Added to SmartCampus Calendar')"
                    >
                        ＋ Add to Calendar
                    </button>
                </div>
            </section>

            <aside class="ai-box">
                <h2>✨ Why this event?</h2>

                <p class="why">
                    This event matches your interests and skills.
                    Your profile includes relevant technical interests
                    and prior participation.
                </p>

                <hr style="border:0;border-top:1px solid #ffd3d0;margin:18px 0">

                <h3>Registration</h3>

                <p class="why">
                    Registered: ${e.seats}. Seats are limited.
                </p>
            </aside>
        </div>
    `;
}


// Register a student for an event
function quickRegister(id) {
    if (!state.registrations.some(r => r.eventId === id)) {
        state.registrations.push({
            eventId: id,
            status: "Registered",
            registeredAt: "18 Sept 2026"
        });

        state.notifications.unshift({
            text: "Registration confirmed successfully.",
            time: "Just now"
        });

        toast("Registration successful ✓");
    } else {
        toast("You are already registered");
    }
}


// Display the event registration confirmation page
function registerView(v) {
    const e = state.events.find(x =>
        x.id === state.selectedEvent
    ) || state.events[0];

    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">REGISTRATION</p>
            <h1>Confirm Registration</h1>

            <p class="subhead">
                ${e.title} • ${e.date} • ${e.venue}
            </p>
        </div>

        <section class="panel">
            <div class="details">
                <div class="detail">
                    <small>Name</small>
                    <b>${state.user.name}</b>
                </div>

                <div class="detail">
                    <small>College Email</small>
                    <b>${state.user.email}</b>
                </div>

                <div class="detail">
                    <small>Branch</small>
                    <b>${state.user.branch}</b>
                </div>

                <div class="detail">
                    <small>Year</small>
                    <b>${state.user.year}</b>
                </div>
            </div>

            <div class="card-actions">
                <button
                    class="btn btn-primary"
                    onclick="quickRegister(${e.id});navigate('my-registrations')"
                >
                    Confirm Registration
                </button>

                <button
                    class="btn btn-outline"
                    onclick="navigate('event-details')"
                >
                    Cancel
                </button>
            </div>
        </section>
    `;
}
// Display all available opportunities
function opportunitiesView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">CAREER</p>
            <h1>Opportunities</h1>
            <p class="subhead">
                Internships, placements, company visits and career
                programs available through your college.
            </p>
        </div>

        <div class="toolbar">
            <input
                class="search"
                placeholder="🔍 Search opportunities..."
            >

            <select class="select">
                <option>All Types</option>
                <option>Internship</option>
                <option>Placement</option>
                <option>Company Visit</option>
            </select>

            <select class="select">
                <option>All Years</option>
                <option>2nd Year+</option>
                <option>3rd & 4th Year</option>
                <option>Final Year</option>
            </select>

            <select class="select">
                <option>All Skills</option>
                <option>Java</option>
                <option>Python</option>
                <option>DSA</option>
            </select>
        </div>

        <div class="grid-3">
            ${state.opportunities.map(opportunityCard).join("")}
        </div>
    `;
}


// Create an opportunity card
function opportunityCard(o) {
    return `
        <article class="card" style="padding:18px">
            <div style="display:flex;gap:12px;align-items:center">
                <div
                    class="company-logo"
                    style="width:48px;height:48px;border:1px solid var(--line);border-radius:8px;font-size:23px;font-weight:800"
                >
                    ${o.company[0]}
                </div>

                <div>
                    <span class="tag">${o.type}</span>
                    <h3>${o.title}</h3>
                    <p class="meta">${o.company}</p>
                </div>
            </div>

            <p class="meta" style="margin-top:13px">
                🎓 ${o.eligibility}
                <br>
                🛠 ${o.skills}
                <br>
                ⏰ Deadline: ${o.deadline}
            </p>

            <p class="why">
                ✨ Eligibility is checked against your profile before applying.
            </p>

            <div class="card-actions">
                <button
                    class="btn btn-primary btn-sm"
                    onclick="openOpportunity(${o.id})"
                >
                    View Details
                </button>

                <button
                    class="btn btn-outline btn-sm"
                    onclick="applyOpportunity(${o.id})"
                >
                    Apply Now
                </button>
            </div>
        </article>
    `;
}


// Open the selected opportunity
function openOpportunity(id) {
    state.selectedOpportunity = id;
    navigate("opportunity-details");
}


// Display details of the selected opportunity
function opportunityDetailsView(v) {
    const o = state.opportunities.find(
        x => x.id === state.selectedOpportunity
    ) || state.opportunities[0];

    v.innerHTML = `
        <button
            class="btn btn-outline btn-sm"
            onclick="navigate('opportunities')"
        >
            ← Back
        </button>

        <section class="panel section-block">
            <span class="tag">${o.type}</span>

            <h1>${o.title}</h1>
            <p class="subhead">${o.company}</p>

            <div class="details">
                <div class="detail">
                    <small>Eligibility</small>
                    <b>${o.eligibility}</b>
                </div>

                <div class="detail">
                    <small>Required Skills</small>
                    <b>${o.skills}</b>
                </div>

                <div class="detail">
                    <small>Deadline</small>
                    <b>${o.deadline}</b>
                </div>

                <div class="detail">
                    <small>Application</small>
                    <b>
                        ${o.external
                            ? "External Company Form"
                            : "SmartCampus Form"}
                    </b>
                </div>
            </div>

            <h2 class="section-block">Description</h2>

            <p class="muted">
                This opportunity is published by the College Admin.
                Review eligibility and required documents before applying.
            </p>

            <div class="ai-box section-block">
                <h2>🤖 Match with your profile</h2>

                <p class="why">
                    You are a good profile match based on your branch,
                    year, interests and listed skills. Add or update
                    skills in Profile to improve recommendations.
                </p>
            </div>

            <div class="card-actions">
                ${o.external
                    ? `
                        <button
                            class="btn btn-primary"
                            onclick="toast('Opening official company application link')"
                        >
                            Apply on Company Website ↗
                        </button>
                    `
                    : `
                        <button
                            class="btn btn-primary"
                            onclick="applyOpportunity(${o.id})"
                        >
                            Apply Now
                        </button>
                    `
                }
            </div>
        </section>
    `;
}


// Open the application page
function applyOpportunity(id) {
    state.selectedOpportunity = id;
    navigate("apply");
}


// Display the application form
function applyView(v) {
    const o = state.opportunities.find(
        x => x.id === state.selectedOpportunity
    ) || state.opportunities[0];

    if (o.external) {
        v.innerHTML = `
            <div class="panel centered">
                <p class="eyebrow">EXTERNAL APPLICATION</p>

                <h1>Apply to ${o.company}</h1>

                <p class="muted">
                    This opportunity uses an official external company form.
                </p>

                <button
                    class="btn btn-primary"
                    onclick="toast('Opening official company form')"
                >
                    Open Company Form ↗
                </button>

                <button
                    class="btn btn-outline"
                    onclick="navigate('opportunities')"
                >
                    Back
                </button>
            </div>
        `;

        return;
    }

    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">APPLICATION</p>
            <h1>Apply for ${o.title}</h1>
            <p class="subhead">
                ${o.company} • ${o.type} • Deadline ${o.deadline}
            </p>
        </div>

        <section class="panel">
            <form
                class="form"
                onsubmit="submitApplication(event,${o.id})"
            >
                <div class="details">
                    <div class="detail">
                        <small>Full Name</small>
                        <b>${state.user.name}</b>
                    </div>

                    <div class="detail">
                        <small>College Email</small>
                        <b>${state.user.email}</b>
                    </div>

                    <div class="detail">
                        <small>College ID</small>
                        <b>GU-CSE-2026-001</b>
                    </div>

                    <div class="detail">
                        <small>Branch / Year</small>
                        <b>
                            ${state.user.branch} • ${state.user.year}
                        </b>
                    </div>
                </div>

                <label>
                    Phone Number
                    <input
                        type="tel"
                        placeholder="Enter phone number"
                        required
                    >
                </label>

                <label>
                    Profile Photo
                    <input
                        type="file"
                        accept="image/*"
                        required
                    >
                </label>

                <label>
                    Resume / CV
                    <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        required
                    >
                </label>

                <label>
                    Cover Letter (optional)
                    <textarea placeholder="Write a short cover letter"></textarea>
                </label>

                <label class="check">
                    <input type="checkbox" required>
                    I confirm that the information and documents are accurate.
                </label>

                <button class="btn btn-primary" type="submit">
                    Submit Application
                </button>
            </form>
        </section>
    `;
}


// Submit the application
function submitApplication(ev, id) {
    ev.preventDefault();

    if (!state.applications.some(a => a.opportunityId === id)) {
        state.applications.push({
            opportunityId: id,
            status: "Submitted",
            appliedAt: "18 Sept 2026",
            resume: "uploaded-resume.pdf"
        });

        state.notifications.unshift({
            text: "Your application has been submitted successfully.",
            time: "Just now"
        });
    }

    toast("Application submitted ✓");
    navigate("my-applications");
}


// Display submitted applications
function applicationsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">CAREER TRACKING</p>
            <h1>My Applications</h1>
        </div>

        <div class="table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th>Opportunity</th>
                        <th>Company</th>
                        <th>Applied</th>
                        <th>Resume</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    ${state.applications.map(a => {
                        const o = state.opportunities.find(
                            x => x.id === a.opportunityId
                        );

                        return `
                            <tr>
                                <td>${o.title}</td>
                                <td>${o.company}</td>
                                <td>${a.appliedAt}</td>
                                <td>📄 ${a.resume}</td>
                                <td>
                                    <span class="status green">
                                        ${a.status}
                                    </span>
                                </td>
                            </tr>
                        `;
                    }).join("")}
                </tbody>
            </table>
        </div>
    `;
}


// Display event registrations
function registrationsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">EVENT ACTIVITY</p>
            <h1>My Registrations</h1>
        </div>

        <div class="list">
            ${state.registrations.map(r => {
                const e = state.events.find(
                    x => x.id === r.eventId
                );

                return `
                    <div class="list-item">
                        <div class="grow">
                            <h3>${e.title}</h3>
                            <p>
                                ${e.date} • ${e.time} • ${e.venue}
                            </p>
                        </div>

                        <span class="status green">
                            ${r.status}
                        </span>

                        <button
                            class="btn btn-outline btn-sm"
                            onclick="toast('Calendar reminder set')"
                        >
                            🔔 Reminder
                        </button>
                    </div>
                `;
            }).join("")}
        </div>
    `;
}


// Display certificates
function certificatesView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ACHIEVEMENTS</p>
            <h1>My Certificates</h1>
        </div>

        <div class="grid-3">
            <div class="panel">
                <span class="tag">VERIFIED</span>
                <h3>AI Workshop</h3>
                <p class="muted">Attended • 20 Sept 2026</p>

                <div class="card-actions">
                    <button class="btn btn-primary btn-sm">
                        View Certificate
                    </button>
                </div>
            </div>

            <div class="panel">
                <span class="tag">VERIFIED</span>
                <h3>Java Workshop</h3>
                <p class="muted">Attended • 15 Aug 2026</p>

                <div class="card-actions">
                    <button class="btn btn-primary btn-sm">
                        View Certificate
                    </button>
                </div>
            </div>

            <div class="panel">
                <span class="tag">VERIFIED</span>
                <h3>Code for Change</h3>
                <p class="muted">Participated • 12 Aug 2026</p>

                <div class="card-actions">
                    <button class="btn btn-primary btn-sm">
                        View Certificate
                    </button>
                </div>
            </div>
        </div>
    `;
}


// Display AI recommendations
function aiView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">PERSONALIZED BY AI</p>
            <h1>Recommended For You ✨</h1>
            <p class="subhead">
                Suggestions based on your branch, year, skills,
                interests and activity.
            </p>
        </div>

        <div class="grid-2">
            <div class="ai-box">
                <h2>Events</h2>

                ${state.events.slice(0, 2).map(e => `
                    <div class="list-item" style="margin-top:12px">
                        <div class="grow">
                            <h3>${e.title}</h3>
                            <p>${e.category} • ${e.date}</p>
                            <p class="why">
                                Because of your ${e.skills} interests.
                            </p>
                        </div>

                        <button
                            class="btn btn-primary btn-sm"
                            onclick="openEvent(${e.id})"
                        >
                            View
                        </button>
                    </div>
                `).join("")}
            </div>

            <div class="ai-box">
                <h2>Opportunities</h2>

                ${state.opportunities.slice(0, 2).map(o => `
                    <div class="list-item" style="margin-top:12px">
                        <div class="grow">
                            <h3>${o.title}</h3>
                            <p>${o.company} • ${o.type}</p>
                            <p class="why">
                                Matches your ${o.skills} profile.
                            </p>
                        </div>

                        <button
                            class="btn btn-primary btn-sm"
                            onclick="openOpportunity(${o.id})"
                        >
                            View
                        </button>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}


// Display the resume builder
function resumeView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">CAREER PROFILE</p>
            <h1>Resume Builder</h1>
            <p class="subhead">
                Your SmartCampus activities can be used to build
                a career-ready resume.
            </p>
        </div>

        <div class="grid-2">
            <form class="panel form">
                <label>
                    Professional Headline
                    <input value="B.Tech CSE Student | Java | Python | DSA">
                </label>

                <label>
                    About Me
                    <textarea>
I am a B.Tech CSE student interested in software development and AI/ML.
                    </textarea>
                </label>

                <label>
                    Projects
                    <textarea>
SmartCampus — College Event & Opportunity Platform
                    </textarea>
                </label>

                <label>
                    Skills
                    <input value="Java, Python, SQL, DSA, HTML, CSS">
                </label>

                <button
                    type="button"
                    class="btn btn-soft"
                    onclick="toast('AI suggestions generated')"
                >
                    🤖 Improve with AI
                </button>

                <button
                    type="button"
                    class="btn btn-primary"
                    onclick="toast('Resume export prepared')"
                >
                    Download Resume
                </button>
            </form>

            <div class="resume-preview">
                <h1>${state.user.name}</h1>

                <p>
                    ${state.user.email} •
                    ${state.user.branch} •
                    ${state.user.year}
                </p>

                <h2>PROFILE</h2>
                <p>
                    B.Tech CSE student interested in software
                    development and AI/ML.
                </p>

                <h2>SKILLS</h2>
                <p>Java • Python • SQL • DSA • HTML • CSS</p>

                <h2>PROJECT</h2>
                <p>
                    <b>SmartCampus</b> — centralized college event
                    and opportunity platform.
                </p>

                <h2>ACTIVITIES</h2>
                <ul>
                    <li>Hackathon participation</li>
                    <li>Technical workshops</li>
                    <li>Verified college activities</li>
                </ul>

                <h2>CERTIFICATES</h2>
                <p>AI Workshop • Java Workshop • Code for Change</p>
            </div>
        </div>
    `;
}


// Display the calendar
function calendarView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">PLAN AHEAD</p>
            <h1>My Calendar</h1>
            <p class="subhead">
                Registered events, deadlines and reminders appear here.
            </p>
        </div>

        <div class="calendar">
            <div class="cal-head">
                <button class="btn btn-outline btn-sm">←</button>
                <h2>September 2026</h2>
                <button class="btn btn-outline btn-sm">→</button>
            </div>

            <div class="cal-grid">
                ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
                    .map(d => `<div class="day">${d}</div>`)
                    .join("")}

                ${Array.from({ length: 30 }, (_, i) => {
                    const day = i + 1;

                    const ev = day === 20
                        ? "AI Workshop"
                        : day === 25
                            ? "Hackathon"
                            : day === 30
                                ? "Internship Deadline"
                                : "";

                    return `
                        <div class="${ev ? "event-day" : ""}">
                            ${day}
                            ${ev ? `<br><b>${ev}</b>` : ""}
                        </div>
                    `;
                }).join("")}
            </div>
        </div>
    `;
}


// Display all notifications
function notificationsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">UPDATES</p>
            <h1>Notifications</h1>
        </div>

        <div class="notification-list">
            ${state.notifications.map(n => `
                <div class="notice">
                    <p>${n.text}</p>
                    <small>${n.time}</small>
                </div>
            `).join("")}
        </div>
    `;
}


// Display the student profile
function profileView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">MY PROFILE</p>
            <h1>Profile</h1>
            <p class="subhead">
                Manage your personal, academic and career information.
            </p>
        </div>

        <div class="profile-grid">
            <section class="profile-card">
                <div class="avatar-large">RB</div>

                <h2 style="margin-top:13px">
                    ${state.user.name}
                </h2>

                <span class="tag">CSE • 3rd Year</span>

                <div class="card-actions" style="justify-content:center">
                    <button class="btn btn-primary btn-sm">
                        Edit Profile
                    </button>
                </div>

                <div class="details">
                    <div class="detail">
                        <small>College Email</small>
                        <b>${state.user.email}</b>
                    </div>

                    <div class="detail">
                        <small>Phone</small>
                        <b>Private</b>
                    </div>

                    <div class="detail">
                        <small>DOB</small>
                        <b>Private</b>
                    </div>

                    <div class="detail">
                        <small>Gender</small>
                        <b>Private</b>
                    </div>
                </div>
            </section>

            <section class="grid-2">
                <div class="panel">
                    <h3>🎓 Academic Information</h3>

                    <div class="details">
                        <div class="detail">
                            <small>College ID</small>
                            <b>GU-CSE-2026-001</b>
                        </div>

                        <div class="detail">
                            <small>Branch</small>
                            <b>CSE</b>
                        </div>

                        <div class="detail">
                            <small>Year</small>
                            <b>3rd Year</b>
                        </div>

                        <div class="detail">
                            <small>Semester</small>
                            <b>5th</b>
                        </div>

                        <div class="detail">
                            <small>Graduation</small>
                            <b>2028</b>
                        </div>
                    </div>
                </div>

                <div class="panel">
                    <h3>💻 Skills & Interests</h3>

                    <p style="margin-top:12px">
                        <span class="tag">Java</span>
                        <span class="tag">Python</span>
                        <span class="tag">SQL</span>
                        <span class="tag">DSA</span>
                    </p>

                    <p style="margin-top:12px">
                        <span class="tag">AI/ML</span>
                        <span class="tag">Web Development</span>
                        <span class="tag">Competitive Programming</span>
                    </p>
                </div>

                <div class="panel">
                    <h3>🔐 Account & Privacy</h3>

                    <p class="muted">
                        Phone, DOB and College ID are private by default.
                    </p>

                    <div class="card-actions">
                        <button class="btn btn-outline btn-sm">
                            Change Password
                        </button>

                        <button class="btn btn-outline btn-sm">
                            Notification Settings
                        </button>
                    </div>
                </div>

                <div class="panel">
                    <h3>🆘 Help & Issues</h3>

                    <p class="muted">
                        Report a problem and track its status.
                    </p>

                    <div class="card-actions">
                        <button
                            class="btn btn-primary btn-sm"
                            onclick="navigate('report-issue')"
                        >
                            Report an Issue
                        </button>

                        <button
                            class="btn btn-outline btn-sm"
                            onclick="navigate('my-issues')"
                        >
                            My Issues
                        </button>
                    </div>
                </div>
            </section>
        </div>
    `;
}


// Display the help and support page
function helpView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">HELP CENTER</p>
            <h1>Help & Support</h1>
            <p class="subhead">
                Find answers or report an issue.
            </p>
        </div>

        <div class="grid-3">
            <div class="panel">
                <h3>FAQs</h3>
                <p>
                    Common questions about events, opportunities
                    and applications.
                </p>
            </div>

            <div class="panel">
                <h3>Report an Issue</h3>
                <p>
                    Event, registration, attendance, certificate
                    or technical issue.
                </p>

                <button
                    class="btn btn-primary btn-sm"
                    onclick="navigate('report-issue')"
                >
                    Report
                </button>
            </div>

            <div class="panel">
                <h3>My Issues</h3>
                <p>
                    Track Pending → Under Review → Resolved.
                </p>

                <button
                    class="btn btn-outline btn-sm"
                    onclick="navigate('my-issues')"
                >
                    View Issues
                </button>
            </div>
        </div>
    `;
}


// Display the report issue form
function reportIssueView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">HELP</p>
            <h1>Report an Issue</h1>
            <p class="subhead">
                Tell the college support team what happened.
            </p>
        </div>

        <section class="panel">
            <form class="form" onsubmit="submitIssue(event)">
                <label>
                    Issue Type

                    <select required>
                        <option>Event Issue</option>
                        <option>Registration Issue</option>
                        <option>Attendance Issue</option>
                        <option>Certificate Issue</option>
                        <option>Technical Issue</option>
                        <option>Other</option>
                    </select>
                </label>

                <label>
                    Description

                    <textarea
                        placeholder="Describe the issue..."
                        required
                    ></textarea>
                </label>

                <button class="btn btn-primary" type="submit">
                    Submit Issue
                </button>
            </form>
        </section>
    `;
}


// Submit a new issue
function submitIssue(e) {
    e.preventDefault();

    state.issues.unshift({
        id: 1025,
        type: "General Issue",
        description: "New issue submitted by student.",
        status: "Pending",
        created: "18 Sept 2026"
    });

    toast("Issue submitted ✓");
    navigate("my-issues");
}


// Display all issues reported by the student
function issuesView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">HELP</p>
            <h1>My Issues</h1>
        </div>

        <div class="table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Created</th>
                    </tr>
                </thead>

                <tbody>
                    ${state.issues.map(i => `
                        <tr>
                            <td>#${i.id}</td>
                            <td>${i.type}</td>
                            <td>${i.description}</td>

                            <td>
                                <span class="status ${
                                    i.status === "Resolved"
                                        ? "green"
                                        : i.status === "Under Review"
                                            ? "amber"
                                            : "red"
                                }">
                                    ${i.status}
                                </span>
                            </td>

                            <td>${i.created}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}
function societyDashboard(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">SOCIETY / ORGANIZER</p>
            <h1>Society Dashboard</h1>
            <p class="subhead">
                Manage events, registrations, attendance and certificates.
            </p>
        </div>

        <div class="grid-4">
            <div class="stat-card">
                <div class="stat red">12</div>
                <small>Total Events</small>
            </div>

            <div class="stat-card">
                <div class="stat">2</div>
                <small>Upcoming</small>
            </div>

            <div class="stat-card">
                <div class="stat">320</div>
                <small>Registrations</small>
            </div>

            <div class="stat-card">
                <div class="stat">275</div>
                <small>Attendees</small>
            </div>
        </div>

        <div class="section-block">
            <div class="section-heading">
                <h2>Upcoming Events</h2>
                <button
                    class="btn btn-primary btn-sm"
                    onclick="navigate('create-event')"
                >
                    + Create Event
                </button>
            </div>

            <div class="list">
                ${state.events.slice(0, 2).map(e => `
                    <div class="list-item">
                        <div class="grow">
                            <h3>${e.title}</h3>
                            <p>${e.date} • ${e.venue}</p>
                        </div>

                        <span class="status green">${e.status}</span>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function createEventView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ORGANIZER</p>
            <h1>Create Event</h1>
            <p class="subhead">
                New society events go to Admin for approval before publication.
            </p>
        </div>

        <section class="panel">
            <form class="form" onsubmit="submitSocietyEvent(event)">

                <label>
                    Event Name
                    <input placeholder="Enter event name" required>
                </label>

                <label>
                    Description
                    <textarea required></textarea>
                </label>

                <label>
                    Category
                    <select>
                        <option>Workshop</option>
                        <option>Hackathon</option>
                        <option>Competition</option>
                        <option>Seminar</option>
                        <option>Cultural</option>
                    </select>
                </label>

                <div class="grid-2">
                    <label>
                        Date
                        <input type="date" required>
                    </label>

                    <label>
                        Start Time
                        <input type="time" required>
                    </label>

                    <label>
                        End Time
                        <input type="time" required>
                    </label>

                    <label>
                        Registration Deadline
                        <input type="date" required>
                    </label>

                    <label>
                        Venue
                        <input placeholder="Auditorium / Lab" required>
                    </label>

                    <label>
                        Capacity
                        <input type="number" placeholder="200" required>
                    </label>

                    <label>
                        Eligible Department
                        <input placeholder="CSE, IT">
                    </label>

                    <label>
                        Eligible Year
                        <input placeholder="3rd Year+">
                    </label>
                </div>

                <label>
                    Skills / Tags
                    <input placeholder="Python, AI/ML, DSA">
                </label>

                <label>
                    Event Poster
                    <input type="file" accept="image/*">
                </label>

                <button class="btn btn-primary" type="submit">
                    Submit for Approval
                </button>

            </form>
        </section>
    `;
}

function submitSocietyEvent(e) {
    e.preventDefault();

    toast("Event submitted to Admin for approval ✓");
    navigate("my-events");
}

function myEventsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ORGANIZER</p>
            <h1>My Events</h1>
        </div>

        <div class="table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th>Event</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Registrations</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    ${state.events.map(e => `
                        <tr>
                            <td>${e.title}</td>
                            <td>${e.date}</td>

                            <td>
                                <span class="status ${
                                    e.status === "Approved" ? "green" : "amber"
                                }">
                                    ${e.status}
                                </span>
                            </td>

                            <td>${e.seats}</td>

                            <td>
                                <button class="btn btn-outline btn-sm">
                                    Manage
                                </button>
                            </td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}

function societyRegistrationsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ORGANIZER</p>
            <h1>Registrations</h1>
        </div>

        <div class="table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th>Student</th>
                        <th>Branch</th>
                        <th>Year</th>
                        <th>Event</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>Student A</td>
                        <td>CSE</td>
                        <td>3rd</td>
                        <td>AI Workshop</td>
                        <td><span class="status green">Registered</span></td>
                    </tr>

                    <tr>
                        <td>Student B</td>
                        <td>ECE</td>
                        <td>4th</td>
                        <td>AI Workshop</td>
                        <td><span class="status green">Registered</span></td>
                    </tr>

                    <tr>
                        <td>Student C</td>
                        <td>CSE</td>
                        <td>3rd</td>
                        <td>Hackathon</td>
                        <td><span class="status green">Registered</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function attendanceView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">QR ATTENDANCE</p>
            <h1>Attendance</h1>
            <p class="subhead">
                Generate a QR code for registered students to mark attendance.
            </p>
        </div>

        <div class="grid-2">
            <section class="panel centered">
                <h2>AI & Future of Technology</h2>

                <div class="qr">
                    SMARTCAMPUS<br>
                    ATTENDANCE<br>
                    QR
                </div>

                <button
                    class="btn btn-primary"
                    onclick="toast('New attendance QR generated')"
                >
                    Generate / Refresh QR
                </button>
            </section>

            <section class="panel">
                <h3>Attendance Summary</h3>

                <div class="details">
                    <div class="detail">
                        <small>Registered</small>
                        <b>120</b>
                    </div>

                    <div class="detail">
                        <small>Present</small>
                        <b>96</b>
                    </div>

                    <div class="detail">
                        <small>Absent</small>
                        <b>24</b>
                    </div>

                    <div class="detail">
                        <small>Rate</small>
                        <b>80%</b>
                    </div>
                </div>
            </section>
        </div>
    `;
}

function analyticsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ANALYTICS</p>
            <h1>Participation Analytics</h1>
        </div>

        <div class="grid-4">
            <div class="stat-card">
                <div class="stat red">320</div>
                <small>Total Registrations</small>
            </div>

            <div class="stat-card">
                <div class="stat">275</div>
                <small>Total Attendees</small>
            </div>

            <div class="stat-card">
                <div class="stat">85.9%</div>
                <small>Attendance Rate</small>
            </div>

            <div class="stat-card">
                <div class="stat">12</div>
                <small>Events Conducted</small>
            </div>
        </div>

        <div class="panel section-block">
            <h3>Registration Trend</h3>

            <div style="height:180px;display:flex;align-items:end;gap:10px;padding-top:25px">
                ${[35, 60, 45, 80, 65, 95, 75].map((n, i) => `
                    <div style="flex:1;height:${n}%;background:var(--red-soft);border:1px solid #ffd0cd;position:relative">
                        <b style="position:absolute;bottom:4px;width:100%;text-align:center;color:var(--red);font-size:10px">
                            ${n}
                        </b>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function adminDashboard(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">COLLEGE ADMIN</p>
            <h1>Admin Dashboard</h1>
            <p class="subhead">
                Control official college information, approvals and opportunities.
            </p>
        </div>

        <div class="grid-4">
            <div class="stat-card">
                <div class="stat red">12,450</div>
                <small>Students</small>
            </div>

            <div class="stat-card">
                <div class="stat">35</div>
                <small>Societies</small>
            </div>

            <div class="stat-card">
                <div class="stat">8</div>
                <small>Pending Approvals</small>
            </div>

            <div class="stat-card">
                <div class="stat">42</div>
                <small>Opportunities</small>
            </div>
        </div>

        <div class="grid-2 section-block">
            <section>
                <h2>Pending Actions</h2>

                <div class="list" style="margin-top:14px">
                    <div class="list-item">
                        <div class="grow">
                            <h3>8 Society Events</h3>
                            <p>Awaiting approval</p>
                        </div>

                        <button
                            class="btn btn-primary btn-sm"
                            onclick="navigate('approvals')"
                        >
                            Review
                        </button>
                    </div>

                    <div class="list-item">
                        <div class="grow">
                            <h3>3 Student Issues</h3>
                            <p>Need response</p>
                        </div>

                        <button
                            class="btn btn-primary btn-sm"
                            onclick="navigate('issues')"
                        >
                            Review
                        </button>
                    </div>
                </div>
            </section>

            <section class="panel">
                <h3>🔐 Admin Security</h3>
                <p class="muted">
                    Secure college account with strong authentication
                    and 2FA/OTP for sensitive administrative actions.
                </p>
            </section>
        </div>
    `;
}

function approvalsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ADMIN</p>
            <h1>Event Approvals</h1>
            <p class="subhead">
                Review society events before they become visible to students.
            </p>
        </div>

        <div class="table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th>Event</th>
                        <th>Society</th>
                        <th>Date</th>
                        <th>Eligibility</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>AI Hackathon</td>
                        <td>Coding Society</td>
                        <td>25 Sept</td>
                        <td>CSE 2nd+</td>

                        <td>
                            <span class="status amber">Pending</span>
                        </td>

                        <td>
                            <button
                                class="btn btn-primary btn-sm"
                                onclick="approve(this)"
                            >
                                Approve
                            </button>

                            <button
                                class="btn btn-danger btn-sm"
                                onclick="toast('Rejection reason requested')"
                            >
                                Reject
                            </button>
                        </td>
                    </tr>

                    <tr>
                        <td>Design Sprint</td>
                        <td>Design Society</td>
                        <td>30 Sept</td>
                        <td>All Years</td>

                        <td>
                            <span class="status amber">Pending</span>
                        </td>

                        <td>
                            <button
                                class="btn btn-primary btn-sm"
                                onclick="approve(this)"
                            >
                                Approve
                            </button>

                            <button
                                class="btn btn-danger btn-sm"
                                onclick="toast('Rejection reason requested')"
                            >
                                Reject
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function approve(btn) {
    const row = btn.parentElement.parentElement;

    row.querySelector("td:nth-child(5)").innerHTML =
        '<span class="status green">Approved</span>';

    btn.disabled = true;

    toast("Event approved ✓");
}

function societiesView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ADMIN</p>
            <h1>Society Management</h1>
        </div>

        <div class="toolbar">
            <button
                class="btn btn-primary btn-sm"
                onclick="toast('Add Society form opened')"
            >
                + Add Society
            </button>

            <input
                class="search"
                placeholder="🔍 Search societies"
            >
        </div>

        <div class="table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th>Society</th>
                        <th>Coordinator</th>
                        <th>Email</th>
                        <th>Events</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>Coding Society</td>
                        <td>Faculty Coordinator</td>
                        <td>coding@college.edu</td>
                        <td>12</td>
                        <td><span class="status green">Active</span></td>
                    </tr>

                    <tr>
                        <td>Tech Society</td>
                        <td>Faculty Coordinator</td>
                        <td>tech@college.edu</td>
                        <td>8</td>
                        <td><span class="status green">Active</span></td>
                    </tr>

                    <tr>
                        <td>Design Society</td>
                        <td>Faculty Coordinator</td>
                        <td>design@college.edu</td>
                        <td>5</td>
                        <td><span class="status green">Active</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function studentsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ADMIN</p>
            <h1>Student Management</h1>
        </div>

        <div class="toolbar">
            <input
                class="search"
                placeholder="🔍 Search student..."
            >

            <select class="select">
                <option>All Branches</option>
                <option>CSE</option>
                <option>ECE</option>
            </select>

            <select class="select">
                <option>All Years</option>
                <option>1st</option>
                <option>2nd</option>
                <option>3rd</option>
                <option>4th</option>
            </select>
        </div>

        <div class="table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>College ID</th>
                        <th>Branch</th>
                        <th>Year</th>
                        <th>Activities</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>Student A</td>
                        <td>GU-CSE-001</td>
                        <td>CSE</td>
                        <td>3rd</td>
                        <td>8</td>
                        <td>
                            <button class="btn btn-outline btn-sm">
                                View
                            </button>
                        </td>
                    </tr>

                    <tr>
                        <td>Student B</td>
                        <td>GU-ECE-024</td>
                        <td>ECE</td>
                        <td>4th</td>
                        <td>11</td>
                        <td>
                            <button class="btn btn-outline btn-sm">
                                View
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function adminApplicationsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ADMIN</p>
            <h1>Application Management</h1>
        </div>

        <div class="table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th>Student</th>
                        <th>Opportunity</th>
                        <th>Company</th>
                        <th>Applied</th>
                        <th>Status</th>
                        <th>Update</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>Student A</td>
                        <td>Software Engineering Internship</td>
                        <td>Google</td>
                        <td>18 Sept</td>

                        <td>
                            <span class="status green">Submitted</span>
                        </td>

                        <td>
                            <select
                                class="select"
                                onchange="toast('Application status updated')"
                            >
                                <option>Submitted</option>
                                <option>Under Review</option>
                                <option>Shortlisted</option>
                                <option>Selected</option>
                                <option>Not Selected</option>
                            </select>
                        </td>
                    </tr>

                    <tr>
                        <td>Student B</td>
                        <td>Software Engineering Internship</td>
                        <td>Google</td>
                        <td>17 Sept</td>

                        <td>
                            <span class="status amber">Under Review</span>
                        </td>

                        <td>
                            <select class="select">
                                <option>Under Review</option>
                                <option>Shortlisted</option>
                                <option>Selected</option>
                            </select>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function announcementsView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">OFFICIAL INFORMATION</p>
            <h1>Announcements</h1>
        </div>

        <section class="panel">
            <form
                class="form"
                onsubmit="publishAnnouncement(event)"
            >
                <label>
                    Title
                    <input
                        placeholder="Official announcement title"
                        required
                    >
                </label>

                <label>
                    Description
                    <textarea
                        placeholder="Announcement details"
                        required
                    ></textarea>
                </label>

                <label>
                    Publish Date
                    <input type="date" required>
                </label>

                <button class="btn btn-primary" type="submit">
                    Publish Announcement
                </button>
            </form>
        </section>

        <div class="section-block">
            <h2>Recent Announcements</h2>

            <div class="list" style="margin-top:14px">
                <div class="list-item">
                    <div class="grow">
                        <h3>Placement Drive by TCS</h3>
                        <p>Official placement announcement • 17 Sept 2026</p>
                    </div>

                    <span class="status green">Published</span>
                </div>

                <div class="list-item">
                    <div class="grow">
                        <h3>Annual Tech Fest 2026 Registrations</h3>
                        <p>Registrations are now open • 15 Sept 2026</p>
                    </div>

                    <span class="status green">Published</span>
                </div>
            </div>
        </div>
    `;
}

function publishAnnouncement(e) {
    e.preventDefault();

    toast("Official announcement published ✓");
}

function adminIssuesView(v) {
    v.innerHTML = `
        <div class="page-title">
            <p class="eyebrow">ADMIN</p>
            <h1>Issues Management</h1>
        </div>

        <div class="table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Student</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>#1024</td>
                        <td>Student A</td>
                        <td>Certificate</td>
                        <td>Certificate not visible</td>
                        <td>
                            <span class="status amber">Under Review</span>
                        </td>
                        <td>
                            <button
                                class="btn btn-primary btn-sm"
                                onclick="toast('Issue marked resolved ✓')"
                            >
                                Resolve
                            </button>
                        </td>
                    </tr>

                    <tr>
                        <td>#1023</td>
                        <td>Student B</td>
                        <td>Registration</td>
                        <td>Unable to register</td>
                        <td>
                            <span class="status red">Pending</span>
                        </td>
                        <td>
                            <button
                                class="btn btn-primary btn-sm"
                                onclick="toast('Issue moved to Under Review')"
                            >
                                Review
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}