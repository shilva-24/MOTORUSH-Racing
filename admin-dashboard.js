
// =====================================
// MOTORUSH - ADMIN DASHBOARD STATISTICS
// =====================================

function getStoredCount(storageKey) {

    const records = JSON.parse(localStorage.getItem(storageKey));

    return Array.isArray(records) ? records.length : 0;

}


function updateDashboardStatistics() {

    const statistics = {
        totalRiders: getStoredCount("motorushRiders"),
        totalTeams: getStoredCount("motorushTeams"),
        totalRaces: getStoredCount("motorushRaces"),
        totalUsers: getStoredCount("motorushUsers")
    };


    Object.entries(statistics).forEach(function ([id, count]) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = String(count).padStart(2, "0");
        }

    });

}


// UPDATE WHEN DASHBOARD LOADS
document.addEventListener("DOMContentLoaded", function () {

    updateDashboardStatistics();

});
