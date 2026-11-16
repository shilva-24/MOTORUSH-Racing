
// =====================================
// MOTORUSH - RESULTS MANAGEMENT
// =====================================

const resultForm = document.getElementById("resultForm");

if (resultForm) {

    const storageKey = "motorushResults";

    // DEFAULT RACE RESULTS

    const defaultResults = [
        {
            id: 2001,
            race: "Thai Grand Prix",
            rider: "Marc Marquez",
            team: "Ducati Lenovo Team",
            position: 1,
            points: 25,
            date: "2026-03-01"
        },
        {
            id: 2002,
            race: "Thai Grand Prix",
            rider: "Francesco Bagnaia",
            team: "Ducati Lenovo Team",
            position: 2,
            points: 20,
            date: "2026-03-01"
        },
        {
            id: 2003,
            race: "Thai Grand Prix",
            rider: "Marco Bezzecchi",
            team: "Aprilia Racing",
            position: 3,
            points: 16,
            date: "2026-03-01"
        },
        {
            id: 2004,
            race: "Brazilian Grand Prix",
            rider: "Jorge Martin",
            team: "Aprilia Racing",
            position: 1,
            points: 25,
            date: "2026-03-22"
        },
        {
            id: 2005,
            race: "Brazilian Grand Prix",
            rider: "Pedro Acosta",
            team: "Red Bull KTM Factory Racing",
            position: 2,
            points: 20,
            date: "2026-03-22"
        },
        {
            id: 2006,
            race: "Brazilian Grand Prix",
            rider: "Fabio Quartararo",
            team: "Monster Energy Yamaha",
            position: 3,
            points: 16,
            date: "2026-03-22"
        }
    ];


    // LOAD SAVED RESULTS

    let results = [];

    try {

        const savedResults = JSON.parse(localStorage.getItem(storageKey));

        if (Array.isArray(savedResults)) {
            results = savedResults;
        } else {
            results = defaultResults;
            saveResults();
        }

    } catch (error) {

        results = defaultResults;
        saveResults();

    }


    // ELEMENTS

    const tableBody = document.getElementById("resultTableBody");
    const searchInput = document.getElementById("resultSearch");
    const raceFilter = document.getElementById("resultRaceFilter");

    const resultModal = document.getElementById("resultModal");

    const addButton = document.getElementById("addResultButton");
    const closeButton = document.getElementById("closeResultModal");
    const cancelButton = document.getElementById("cancelResultButton");

    const resultId = document.getElementById("resultId");
    const resultRace = document.getElementById("resultRace");
    const resultRider = document.getElementById("resultRider");
    const resultTeam = document.getElementById("resultTeam");
    const resultPosition = document.getElementById("resultPosition");
    const resultPoints = document.getElementById("resultPoints");
    const resultDate = document.getElementById("resultDate");

    const modalTitle = document.getElementById("resultModalTitle");


    // SAVE RESULTS

    function saveResults() {
        localStorage.setItem(storageKey, JSON.stringify(results));
    }


    // FORMAT DATE

    function formatDate(dateValue) {

        if (!dateValue) return "—";

        const parts = dateValue.split("-");

        if (parts.length !== 3) return dateValue;

        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }


    // UPDATE RACE FILTER

    function updateRaceFilter() {

        const selectedRace = raceFilter.value;

        const races = [...new Set(
            results.map(result => result.race)
        )].sort();

        raceFilter.innerHTML = '<option value="">All Races</option>';

        races.forEach(function (race) {

            const option = document.createElement("option");

            option.value = race;
            option.textContent = race;

            raceFilter.appendChild(option);

        });

        if (races.includes(selectedRace)) {
            raceFilter.value = selectedRace;
        }
    }


    // UPDATE SUMMARY

    function updateSummary() {

        const winners = results.filter(function (result) {
            return Number(result.position) === 1;
        });

        const totalPoints = results.reduce(function (total, result) {
            return total + Number(result.points || 0);
        }, 0);

        document.getElementById("resultTotal").textContent =
            String(results.length).padStart(2, "0");

        document.getElementById("winnerTotal").textContent =
            String(winners.length).padStart(2, "0");

        document.getElementById("pointsTotal").textContent =
            String(totalPoints).padStart(2, "0");
    }


    // DISPLAY RESULTS

    function displayResults() {

        const searchText = searchInput.value.toLowerCase().trim();
        const selectedRace = raceFilter.value;

        const filteredResults = results.filter(function (result) {

            const searchableText = [
                result.race,
                result.rider,
                result.team,
                result.position
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(searchText);

            const matchesRace =
                selectedRace === "" || result.race === selectedRace;

            return matchesSearch && matchesRace;
        });

        // Sort by race date, then finishing position

        filteredResults.sort(function (a, b) {

            const dateDifference =
                new Date(a.date) - new Date(b.date);

            if (dateDifference !== 0) {
                return dateDifference;
            }

            return Number(a.position) - Number(b.position);
        });

        tableBody.innerHTML = "";

        if (filteredResults.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-rider-message">
                        No matching race results found.
                    </td>
                </tr>
            `;

        } else {

            filteredResults.forEach(function (result) {

                const row = document.createElement("tr");

                const values = [
                    result.race,
                    result.rider,
                    result.team,
                    "#" + result.position,
                    result.points
                ];

                values.forEach(function (value) {

                    const cell = document.createElement("td");
                    cell.textContent = value;

                    row.appendChild(cell);

                });


                // ACTIONS

                const actionCell = document.createElement("td");

                actionCell.className = "rider-action-cell";


                // EDIT BUTTON

                const editButton = document.createElement("button");

                editButton.type = "button";
                editButton.className = "edit-rider-button";
                editButton.textContent = "EDIT";

                editButton.addEventListener("click", function () {
                    editResult(result.id);
                });


                // DELETE BUTTON

                const deleteButton = document.createElement("button");

                deleteButton.type = "button";
                deleteButton.className = "delete-rider-button";
                deleteButton.textContent = "DELETE";

                deleteButton.addEventListener("click", function () {
                    deleteResult(result.id);
                });


                actionCell.appendChild(editButton);
                actionCell.appendChild(deleteButton);

                row.appendChild(actionCell);

                tableBody.appendChild(row);

            });

        }

        updateRaceFilter();

        updateSummary();

        document.getElementById("resultTableNote").textContent =
            `Showing ${filteredResults.length} of ${results.length} race results.`;
    }


    // CLEAR ERRORS

    function clearErrors() {

        document.querySelectorAll("#resultForm .rider-field-error")
            .forEach(function (error) {
                error.textContent = "";
            });
    }


    // OPEN ADD FORM

    function openAddForm() {

        resultForm.reset();

        resultId.value = "";

        clearErrors();

        modalTitle.innerHTML = 'ADD <span>RESULT</span>';

        resultDate.value = new Date().toISOString().split("T")[0];

        resultModal.classList.add("show");
    }


    // CLOSE FORM

    function closeForm() {

        resultModal.classList.remove("show");

        resultForm.reset();

        resultId.value = "";

        clearErrors();
    }


    // EDIT RESULT

    function editResult(id) {

        const result = results.find(function (item) {
            return String(item.id) === String(id);
        });

        if (!result) return;

        clearErrors();

        resultId.value = result.id;
        resultRace.value = result.race;
        resultRider.value = result.rider;
        resultTeam.value = result.team;
        resultPosition.value = result.position;
        resultPoints.value = result.points;
        resultDate.value = result.date;

        modalTitle.innerHTML = 'EDIT <span>RESULT</span>';

        resultModal.classList.add("show");
    }


    // DELETE RESULT

    function deleteResult(id) {

        const result = results.find(function (item) {
            return String(item.id) === String(id);
        });

        if (!result) return;

        const confirmed = confirm(
            `Delete the result of ${result.rider} from ${result.race}?`
        );

        if (confirmed) {

            results = results.filter(function (item) {
                return String(item.id) !== String(id);
            });

            saveResults();

            displayResults();

            alert("Race result deleted successfully.");
        }
    }


    // VALIDATE RESULT FORM

    function validateResultForm() {

        clearErrors();

        let valid = true;

        const raceValue = resultRace.value.trim();
        const riderValue = resultRider.value.trim();
        const teamValue = resultTeam.value.trim();

        const positionValue = Number(resultPosition.value);
        const pointsValue = Number(resultPoints.value);

        const dateValue = resultDate.value;


        // RACE VALIDATION

        if (raceValue.length < 3) {

            document.getElementById("resultRaceError").textContent =
                "Enter a valid Grand Prix name.";

            valid = false;
        }


        // RIDER VALIDATION

        if (riderValue.length < 3) {

            document.getElementById("resultRiderError").textContent =
                "Enter a valid rider name.";

            valid = false;
        }


        // TEAM VALIDATION

        if (teamValue.length < 3) {

            document.getElementById("resultTeamError").textContent =
                "Enter a valid team name.";

            valid = false;
        }


        // POSITION VALIDATION

        if (
            resultPosition.value === "" ||
            !Number.isInteger(positionValue) ||
            positionValue < 1 ||
            positionValue > 30
        ) {

            document.getElementById("resultPositionError").textContent =
                "Position must be between 1 and 30.";

            valid = false;
        }


        // POINTS VALIDATION

        if (
            resultPoints.value === "" ||
            !Number.isInteger(pointsValue) ||
            pointsValue < 0 ||
            pointsValue > 100
        ) {

            document.getElementById("resultPointsError").textContent =
                "Enter points between 0 and 100.";

            valid = false;
        }


        // DATE VALIDATION

        if (!dateValue) {

            document.getElementById("resultDateError").textContent =
                "Select a race date.";

            valid = false;
        }


        // DUPLICATE RIDER RESULT VALIDATION

        const duplicateResult = results.some(function (result) {

            return (
                result.race.toLowerCase() === raceValue.toLowerCase() &&
                result.rider.toLowerCase() === riderValue.toLowerCase() &&
                String(result.id) !== String(resultId.value)
            );

        });

        if (duplicateResult) {

            document.getElementById("resultRiderError").textContent =
                "This rider already has a result for this race.";

            valid = false;
        }

        return valid;
    }


    // SAVE OR UPDATE RESULT

    resultForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!validateResultForm()) return;

        const existingId = resultId.value;

        const resultData = {

            id: existingId ? Number(existingId) : Date.now(),

            race: resultRace.value.trim(),

            rider: resultRider.value.trim(),

            team: resultTeam.value.trim(),

            position: Number(resultPosition.value),

            points: Number(resultPoints.value),

            date: resultDate.value

        };


        if (existingId) {

            results = results.map(function (result) {

                return String(result.id) === String(existingId)
                    ? resultData
                    : result;

            });

            alert("Race result updated successfully.");

        } else {

            results.push(resultData);

            alert("New race result added successfully.");

        }

        saveResults();

        displayResults();

        closeForm();

    });


    // EVENT LISTENERS

    addButton.addEventListener("click", openAddForm);

    closeButton.addEventListener("click", closeForm);

    cancelButton.addEventListener("click", closeForm);

    searchInput.addEventListener("input", displayResults);

    raceFilter.addEventListener("change", displayResults);

    resultModal.addEventListener("click", function (event) {

        if (event.target === resultModal) {
            closeForm();
        }

    });


    // INITIAL DISPLAY

    displayResults();

}
