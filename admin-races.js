
// =====================================
// MOTORUSH - RACE MANAGEMENT
// =====================================

const raceForm = document.getElementById("raceForm");

if (raceForm) {

    const defaultRaces = [
        { id: 1, round: 1, name: "Thailand Grand Prix", country: "Thailand", circuit: "Chang International Circuit", date: "2026-03-01", status: "Completed" },
        { id: 2, round: 2, name: "Brazilian Grand Prix", country: "Brazil", circuit: "Autodromo Internacional Ayrton Senna", date: "2026-03-22", status: "Completed" },
        { id: 3, round: 3, name: "Americas Grand Prix", country: "United States", circuit: "Circuit of the Americas", date: "2026-03-29", status: "Completed" },
        { id: 4, round: 4, name: "Spanish Grand Prix", country: "Spain", circuit: "Circuito de Jerez", date: "2026-04-26", status: "Completed" },
        { id: 5, round: 5, name: "French Grand Prix", country: "France", circuit: "Le Mans", date: "2026-05-10", status: "Completed" },
        { id: 6, round: 6, name: "Catalan Grand Prix", country: "Spain", circuit: "Circuit de Barcelona-Catalunya", date: "2026-05-17", status: "Completed" },
        { id: 7, round: 7, name: "Italian Grand Prix", country: "Italy", circuit: "Mugello Circuit", date: "2026-05-31", status: "Completed" },
        { id: 8, round: 8, name: "Hungarian Grand Prix", country: "Hungary", circuit: "Balaton Park Circuit", date: "2026-06-07", status: "Completed" },
        { id: 9, round: 9, name: "Czech Grand Prix", country: "Czechia", circuit: "Automotodrom Brno", date: "2026-06-21", status: "Completed" },
        { id: 10, round: 10, name: "Dutch Grand Prix", country: "Netherlands", circuit: "TT Circuit Assen", date: "2026-06-28", status: "Completed" },
        { id: 11, round: 11, name: "German Grand Prix", country: "Germany", circuit: "Sachsenring", date: "2026-07-12", status: "Completed" },
        { id: 12, round: 12, name: "British Grand Prix", country: "United Kingdom", circuit: "Silverstone Circuit", date: "2026-08-09", status: "Completed" },
        { id: 13, round: 13, name: "Aragon Grand Prix", country: "Spain", circuit: "MotorLand Aragon", date: "2026-08-30", status: "Completed" },
        { id: 14, round: 14, name: "San Marino Grand Prix", country: "Italy", circuit: "Misano World Circuit", date: "2026-09-13", status: "Completed" },
        { id: 15, round: 15, name: "Austrian Grand Prix", country: "Austria", circuit: "Red Bull Ring", date: "2026-09-20", status: "Completed" },
        { id: 16, round: 16, name: "Japanese Grand Prix", country: "Japan", circuit: "Mobility Resort Motegi", date: "2026-10-04", status: "Completed" },
        { id: 17, round: 17, name: "Indonesian Grand Prix", country: "Indonesia", circuit: "Mandalika International Street Circuit", date: "2026-10-11", status: "Completed" },
        { id: 18, round: 18, name: "Australian Grand Prix", country: "Australia", circuit: "Phillip Island Circuit", date: "2026-10-25", status: "Completed" },
        { id: 19, round: 19, name: "Malaysian Grand Prix", country: "Malaysia", circuit: "Sepang International Circuit", date: "2026-11-01", status: "Completed" },
        { id: 20, round: 20, name: "Qatar Grand Prix", country: "Qatar", circuit: "Lusail International Circuit", date: "2026-11-08", status: "Completed" },
        { id: 21, round: 21, name: "Portuguese Grand Prix", country: "Portugal", circuit: "Algarve International Circuit", date: "2026-11-22", status: "Upcoming" },
        { id: 22, round: 22, name: "Valencia Grand Prix", country: "Spain", circuit: "Circuit Ricardo Tormo", date: "2026-11-29", status: "Upcoming" }
    ];


    const storageKey = "motorushRaces";

    let races = JSON.parse(localStorage.getItem(storageKey));

    if (!Array.isArray(races)) {
        races = defaultRaces;
        saveRaces();
    }


    // ELEMENTS
    const tableBody = document.getElementById("raceTableBody");
    const searchInput = document.getElementById("raceSearch");
    const statusFilter = document.getElementById("raceStatusFilter");

    const raceModal = document.getElementById("raceModal");

    const addButton = document.getElementById("addRaceButton");
    const closeButton = document.getElementById("closeRaceModal");
    const cancelButton = document.getElementById("cancelRaceButton");

    const raceId = document.getElementById("raceId");
    const raceRound = document.getElementById("raceRound");
    const raceName = document.getElementById("raceName");
    const raceCountry = document.getElementById("raceCountry");
    const raceCircuit = document.getElementById("raceCircuit");
    const raceDate = document.getElementById("raceDate");
    const raceStatus = document.getElementById("raceStatus");

    const modalTitle = document.getElementById("raceModalTitle");


    // SAVE RACES
    function saveRaces() {
        localStorage.setItem(storageKey, JSON.stringify(races));
    }


    // FORMAT DATE
    function formatDate(dateValue) {

        if (!dateValue) return "—";

        const parts = dateValue.split("-");

        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }


    // DISPLAY RACES
    function displayRaces() {

        const searchText = searchInput.value.toLowerCase();
        const selectedStatus = statusFilter.value;

        const filteredRaces = races
            .filter(function (race) {

                const searchableText = [
                    race.name,
                    race.country,
                    race.circuit,
                    race.round
                ].join(" ").toLowerCase();

                const matchesSearch = searchableText.includes(searchText);

                const matchesStatus =
                    selectedStatus === "" ||
                    race.status === selectedStatus;

                return matchesSearch && matchesStatus;
            })
            .sort(function (a, b) {
                return Number(a.round) - Number(b.round);
            });


        tableBody.innerHTML = "";

        if (filteredRaces.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="empty-rider-message">
                        No matching race records found.
                    </td>
                </tr>
            `;

        } else {

            filteredRaces.forEach(function (race) {

                const row = document.createElement("tr");

                const values = [
                    "R" + race.round,
                    race.name,
                    race.country,
                    race.circuit,
                    formatDate(race.date)
                ];

                values.forEach(function (value) {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });


                const statusCell = document.createElement("td");
                const statusBadge = document.createElement("span");

                statusBadge.className =
                    race.status === "Completed"
                        ? "race-status-badge completed"
                        : "race-status-badge upcoming";

                statusBadge.textContent = race.status;

                statusCell.appendChild(statusBadge);
                row.appendChild(statusCell);


                const actionCell = document.createElement("td");
                actionCell.className = "rider-action-cell";

                const editButton = document.createElement("button");
                editButton.type = "button";
                editButton.className = "edit-rider-button";
                editButton.textContent = "EDIT";

                editButton.addEventListener("click", function () {
                    editRace(race.id);
                });


                const deleteButton = document.createElement("button");
                deleteButton.type = "button";
                deleteButton.className = "delete-rider-button";
                deleteButton.textContent = "DELETE";

                deleteButton.addEventListener("click", function () {
                    deleteRace(race.id);
                });


                actionCell.appendChild(editButton);
                actionCell.appendChild(deleteButton);
                row.appendChild(actionCell);

                tableBody.appendChild(row);
            });
        }

        updateSummary();

        document.getElementById("raceTableNote").textContent =
            `Showing ${filteredRaces.length} of ${races.length} race records.`;
    }


    // UPDATE SUMMARY
    function updateSummary() {

        document.getElementById("raceTotal").textContent = races.length;

        const completed = races.filter(function (race) {
            return race.status === "Completed";
        }).length;

        const upcoming = races.filter(function (race) {
            return race.status === "Upcoming";
        }).length;

        document.getElementById("completedRaceTotal").textContent = completed;
        document.getElementById("upcomingRaceTotal").textContent = upcoming;
    }


    // CLEAR ERRORS
    function clearErrors() {

        document.querySelectorAll("#raceForm .rider-field-error")
            .forEach(function (error) {
                error.textContent = "";
            });
    }


    // OPEN ADD FORM
    function openAddForm() {

        raceForm.reset();
        raceId.value = "";

        clearErrors();

        modalTitle.innerHTML = 'ADD NEW <span>RACE</span>';
        raceModal.classList.add("show");
    }


    // CLOSE FORM
    function closeForm() {

        raceModal.classList.remove("show");

        raceForm.reset();
        raceId.value = "";

        clearErrors();
    }


    // EDIT RACE
    function editRace(id) {

        const race = races.find(function (item) {
            return item.id === id;
        });

        if (!race) return;

        clearErrors();

        raceId.value = race.id;
        raceRound.value = race.round;
        raceName.value = race.name;
        raceCountry.value = race.country;
        raceCircuit.value = race.circuit;
        raceDate.value = race.date;
        raceStatus.value = race.status;

        modalTitle.innerHTML = 'EDIT <span>RACE</span>';

        raceModal.classList.add("show");
    }


    // DELETE RACE
    function deleteRace(id) {

        const race = races.find(function (item) {
            return item.id === id;
        });

        if (!race) return;

        const confirmed = confirm(
            `Are you sure you want to delete Round ${race.round}: ${race.name}?`
        );

        if (confirmed) {

            races = races.filter(function (item) {
                return item.id !== id;
            });

            saveRaces();
            displayRaces();
        }
    }


    // VALIDATE FORM
    function validateRaceForm() {

        clearErrors();

        let valid = true;

        const roundNumber = Number(raceRound.value);

        if (
            raceRound.value.trim() === "" ||
            !Number.isInteger(roundNumber) ||
            roundNumber < 1 ||
            roundNumber > 99
        ) {

            document.getElementById("raceRoundError").textContent =
                "Enter a valid round number.";

            valid = false;

        } else {

            const duplicateRound = races.some(function (race) {
                return (
                    Number(race.round) === roundNumber &&
                    String(race.id) !== raceId.value
                );
            });

            if (duplicateRound) {

                document.getElementById("raceRoundError").textContent =
                    "This round number already exists.";

                valid = false;
            }
        }


        if (raceName.value.trim().length < 3) {
            document.getElementById("raceNameError").textContent =
                "Enter a valid Grand Prix name.";
            valid = false;
        }

        if (raceCountry.value.trim().length < 2) {
            document.getElementById("raceCountryError").textContent =
                "Enter a valid country.";
            valid = false;
        }

        if (raceCircuit.value.trim().length < 3) {
            document.getElementById("raceCircuitError").textContent =
                "Enter a valid circuit name.";
            valid = false;
        }

        if (raceDate.value === "") {
            document.getElementById("raceDateError").textContent =
                "Select the race date.";
            valid = false;
        }

        if (raceStatus.value === "") {
            document.getElementById("raceStatusError").textContent =
                "Select the race status.";
            valid = false;
        }

        return valid;
    }


    // SAVE OR UPDATE RACE
    raceForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!validateRaceForm()) return;

        const existingId = raceId.value;

        const raceData = {
            id: existingId ? Number(existingId) : Date.now(),
            round: Number(raceRound.value),
            name: raceName.value.trim(),
            country: raceCountry.value.trim(),
            circuit: raceCircuit.value.trim(),
            date: raceDate.value,
            status: raceStatus.value
        };

        if (existingId) {

            races = races.map(function (race) {
                return race.id === Number(existingId) ? raceData : race;
            });

        } else {

            races.push(raceData);

        }

        saveRaces();
        displayRaces();
        closeForm();

    });


    // EVENT LISTENERS
    addButton.addEventListener("click", openAddForm);

    closeButton.addEventListener("click", closeForm);

    cancelButton.addEventListener("click", closeForm);

    searchInput.addEventListener("input", displayRaces);

    statusFilter.addEventListener("change", displayRaces);

    raceModal.addEventListener("click", function (event) {
        if (event.target === raceModal) {
            closeForm();
        }
    });


    // INITIAL DISPLAY
    displayRaces();

}
