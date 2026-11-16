
// ==========================================
// MOTORUSH - ADMIN REPORTS
// ==========================================


// LOAD DATA FROM LOCAL STORAGE

function getReportData(key) {

    try {

        const data = JSON.parse(localStorage.getItem(key));

        return Array.isArray(data) ? data : [];

    } catch (error) {

        return [];

    }
}


// LOAD ALL PROJECT DATA

function loadReportData() {

    const users = getReportData("motorushUsers");
    const riders = getReportData("motorushRiders");
    const teams = getReportData("motorushTeams");
    const races = getReportData("motorushRaces");
    const results = getReportData("motorushResults");

    return {
        users,
        riders,
        teams,
        races,
        results
    };
}


// SAFE TEXT DISPLAY

function safeReportText(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}


// GET RACE NAME

function getRaceName(race) {

    return race.name || race.raceName || race.race || "Unnamed Race";

}


// GET RIDER NAME

function getRiderName(rider) {

    return rider.name || rider.riderName || "Unknown Rider";

}


// GET TEAM NAME

function getTeamName(team) {

    return team.name || team.teamName || "Unknown Team";

}


// GET RACE STATUS

function getRaceStatus(race) {

    return String(race.status || "").toLowerCase();

}


// UPDATE MAIN STATISTICS

function updateMainStatistics(data) {

    document.getElementById("reportUsers").textContent =
        data.users.length;

    document.getElementById("reportRiders").textContent =
        data.riders.length;

    document.getElementById("reportTeams").textContent =
        data.teams.length;

    document.getElementById("reportRaces").textContent =
        data.races.length;

    document.getElementById("reportGenerated").textContent =
        "Report generated on: " + new Date().toLocaleString();

}


// UPDATE RACE OVERVIEW

function updateRaceOverview(data) {

    const completed = data.races.filter(function (race) {

        return getRaceStatus(race) === "completed";

    }).length;

    const upcoming = data.races.filter(function (race) {

        return getRaceStatus(race) === "upcoming";

    }).length;

    const total = data.races.length;

    const resultTotal = data.results.length;

    document.getElementById("completedRaceCount").textContent =
        completed;

    document.getElementById("upcomingRaceCount").textContent =
        upcoming;

    document.getElementById("reportResults").textContent =
        resultTotal;

    document.getElementById("completedRaceBar").style.width =
        (total ? completed / total * 100 : 0) + "%";

    document.getElementById("upcomingRaceBar").style.width =
        (total ? upcoming / total * 100 : 0) + "%";

    document.getElementById("resultBar").style.width =
        (resultTotal ? 100 : 0) + "%";

}


// UPDATE USER OVERVIEW

function updateUserOverview(data) {

    const active = data.users.filter(function (user) {

        return user.status === "Active";

    }).length;

    const inactive = data.users.filter(function (user) {

        return user.status === "Inactive";

    }).length;

    const total = data.users.length;

    const points = data.results.reduce(function (sum, result) {

        return sum + Number(result.points || 0);

    }, 0);

    document.getElementById("reportActiveUsers").textContent =
        active;

    document.getElementById("reportInactiveUsers").textContent =
        inactive;

    document.getElementById("reportPoints").textContent =
        points;

    document.getElementById("activeUserBar").style.width =
        (total ? active / total * 100 : 0) + "%";

    document.getElementById("inactiveUserBar").style.width =
        (total ? inactive / total * 100 : 0) + "%";

    document.getElementById("pointsBar").style.width =
        (points ? 100 : 0) + "%";

}


// CALCULATE TOP RIDERS

function calculateTopRiders(results) {

    const riderPoints = {};

    results.forEach(function (result) {

        const riderName = result.rider || "Unknown Rider";

        if (!riderPoints[riderName]) {

            riderPoints[riderName] = {
                name: riderName,
                team: result.team || "Unknown Team",
                points: 0
            };

        }

        riderPoints[riderName].points += Number(result.points || 0);

    });

    return Object.values(riderPoints).sort(function (a, b) {

        return b.points - a.points;

    });

}


// DISPLAY TOP RIDERS

function displayTopRiders(results) {

    const table = document.getElementById("topRidersTable");

    const topRiders = calculateTopRiders(results).slice(0, 5);

    table.innerHTML = "";

    if (topRiders.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="4" class="report-empty">
                    No rider results available.
                </td>
            </tr>
        `;

        return;
    }

    topRiders.forEach(function (rider, index) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${safeReportText(rider.name)}</td>
            <td>${safeReportText(rider.team)}</td>
            <td>${rider.points}</td>
        `;

        table.appendChild(row);

    });

}


// CALCULATE TOP TEAMS

function calculateTopTeams(results) {

    const teamPoints = {};

    results.forEach(function (result) {

        const teamName = result.team || "Unknown Team";

        if (!teamPoints[teamName]) {

            teamPoints[teamName] = {
                name: teamName,
                points: 0
            };

        }

        teamPoints[teamName].points += Number(result.points || 0);

    });

    return Object.values(teamPoints).sort(function (a, b) {

        return b.points - a.points;

    });

}


// DISPLAY TOP TEAMS

function displayTopTeams(results) {

    const table = document.getElementById("topTeamsTable");

    const topTeams = calculateTopTeams(results).slice(0, 5);

    table.innerHTML = "";

    if (topTeams.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="3" class="report-empty">
                    No team results available.
                </td>
            </tr>
        `;

        return;
    }

    topTeams.forEach(function (team, index) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${safeReportText(team.name)}</td>
            <td>${team.points}</td>
        `;

        table.appendChild(row);

    });

}


// DISPLAY RECENT RESULTS

function displayRecentResults(results) {

    const table = document.getElementById("recentResultsTable");

    const recentResults = [...results].sort(function (a, b) {

        return new Date(b.date || 0) - new Date(a.date || 0);

    }).slice(0, 8);

    table.innerHTML = "";

    if (recentResults.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6" class="report-empty">
                    No race results available.
                </td>
            </tr>
        `;

        return;
    }

    recentResults.forEach(function (result) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${safeReportText(result.race)}</td>
            <td>${safeReportText(result.rider)}</td>
            <td>${safeReportText(result.team)}</td>
            <td>#${Number(result.position) || "-"}</td>
            <td>${Number(result.points) || 0}</td>
            <td>${safeReportText(result.date || "—")}</td>
        `;

        table.appendChild(row);

    });

}


// EXPORT REPORT AS CSV

function exportReportsCSV() {

    const data = loadReportData();

    const rows = [
        ["MOTORUSH ADMIN REPORT"],
        ["Generated On", new Date().toLocaleString()],
        [],
        ["PROJECT STATISTICS"],
        ["Category", "Total"],
        ["Registered Users", data.users.length],
        ["Riders", data.riders.length],
        ["Teams", data.teams.length],
        ["Races", data.races.length],
        ["Race Results", data.results.length],
        [],
        ["USER REPORT"],
        ["Name", "Email", "Phone", "Status", "Joined Date"]
    ];

    data.users.forEach(function (user) {

        rows.push([
            user.name,
            user.email,
            user.phone,
            user.status,
            user.joined
        ]);

    });

    rows.push([]);

    rows.push([
        "RACE RESULTS REPORT"
    ]);

    rows.push([
        "Grand Prix",
        "Rider",
        "Team",
        "Position",
        "Points",
        "Date"
    ]);

    data.results.forEach(function (result) {

        rows.push([
            result.race,
            result.rider,
            result.team,
            result.position,
            result.points,
            result.date
        ]);

    });

    const csvContent = rows.map(function (row) {

        return row.map(function (value) {

            const text = String(value ?? "");

            return '"' + text.replace(/"/g, '""') + '"';

        }).join(",");

    }).join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "MotoRush_Admin_Report.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

}


// REFRESH ALL REPORTS

function refreshReports() {

    const data = loadReportData();

    updateMainStatistics(data);

    updateRaceOverview(data);

    updateUserOverview(data);

    displayTopRiders(data.results);

    displayTopTeams(data.results);

    displayRecentResults(data.results);

}


// BUTTON EVENTS

document.getElementById("refreshReportsButton")
    .addEventListener("click", refreshReports);

document.getElementById("exportReportButton")
    .addEventListener("click", exportReportsCSV);


// INITIALIZE REPORTS

refreshReports();
