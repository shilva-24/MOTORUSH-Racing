
// =====================================
// MOTORUSH - TEAM MANAGEMENT
// =====================================

const teamForm = document.getElementById("teamForm");

if (teamForm) {

    const defaultTeams = [
        {
            id: 1,
            name: "Ducati Lenovo Team",
            manufacturer: "Ducati",
            riderOne: "Marc Marquez",
            riderTwo: "Francesco Bagnaia"
        },
        {
            id: 2,
            name: "Aprilia Racing",
            manufacturer: "Aprilia",
            riderOne: "Marco Bezzecchi",
            riderTwo: "Jorge Martin"
        },
        {
            id: 3,
            name: "Red Bull KTM Factory Racing",
            manufacturer: "KTM",
            riderOne: "Pedro Acosta",
            riderTwo: "Brad Binder"
        },
        {
            id: 4,
            name: "Honda HRC Castrol",
            manufacturer: "Honda",
            riderOne: "Joan Mir",
            riderTwo: "Luca Marini"
        },
        {
            id: 5,
            name: "Monster Energy Yamaha",
            manufacturer: "Yamaha",
            riderOne: "Fabio Quartararo",
            riderTwo: "Alex Rins"
        },
        {
            id: 6,
            name: "BK8 Gresini Racing",
            manufacturer: "Ducati",
            riderOne: "Alex Marquez",
            riderTwo: "Fermin Aldeguer"
        },
        {
            id: 7,
            name: "Pertamina Enduro VR46 Racing Team",
            manufacturer: "Ducati",
            riderOne: "Fabio Di Giannantonio",
            riderTwo: "Franco Morbidelli"
        },
        {
            id: 8,
            name: "Red Bull KTM Tech3",
            manufacturer: "KTM",
            riderOne: "Maverick Vinales",
            riderTwo: "Enea Bastianini"
        },
        {
            id: 9,
            name: "LCR Honda",
            manufacturer: "Honda",
            riderOne: "Johann Zarco",
            riderTwo: "Diogo Moreira"
        },
        {
            id: 10,
            name: "Prima Pramac Yamaha",
            manufacturer: "Yamaha",
            riderOne: "Toprak Razgatlioglu",
            riderTwo: "Jack Miller"
        },
        {
            id: 11,
            name: "Trackhouse MotoGP Team",
            manufacturer: "Aprilia",
            riderOne: "Raul Fernandez",
            riderTwo: "Ai Ogura"
        }
    ];


    const storageKey = "motorushTeams";

    let teams = JSON.parse(localStorage.getItem(storageKey));

    if (!Array.isArray(teams)) {
        teams = defaultTeams;
        saveTeams();
    }


    // ELEMENTS
    const tableBody = document.getElementById("teamTableBody");
    const searchInput = document.getElementById("teamSearch");
    const manufacturerFilter = document.getElementById("manufacturerFilter");

    const teamModal = document.getElementById("teamModal");

    const addButton = document.getElementById("addTeamButton");
    const closeButton = document.getElementById("closeTeamModal");
    const cancelButton = document.getElementById("cancelTeamButton");

    const teamId = document.getElementById("teamId");
    const teamName = document.getElementById("teamName");
    const teamManufacturer = document.getElementById("teamManufacturer");
    const teamRiderOne = document.getElementById("teamRiderOne");
    const teamRiderTwo = document.getElementById("teamRiderTwo");

    const modalTitle = document.getElementById("teamModalTitle");


    // SAVE TEAMS
    function saveTeams() {
        localStorage.setItem(storageKey, JSON.stringify(teams));
    }


    // DISPLAY TEAMS
    function displayTeams() {

        const searchText = searchInput.value.toLowerCase();
        const selectedManufacturer = manufacturerFilter.value;

        const filteredTeams = teams.filter(function (team) {

            const searchableText = [
                team.name,
                team.manufacturer,
                team.riderOne,
                team.riderTwo
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(searchText);

            const matchesManufacturer =
                selectedManufacturer === "" ||
                team.manufacturer === selectedManufacturer;

            return matchesSearch && matchesManufacturer;
        });

        tableBody.innerHTML = "";

        if (filteredTeams.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-rider-message">
                        No matching team records found.
                    </td>
                </tr>
            `;

        } else {

            filteredTeams.forEach(function (team, index) {

                const row = document.createElement("tr");

                const values = [
                    index + 1,
                    team.name,
                    team.manufacturer,
                    team.riderOne,
                    team.riderTwo
                ];

                values.forEach(function (value) {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

                const actionCell = document.createElement("td");
                actionCell.className = "rider-action-cell";

                const editButton = document.createElement("button");
                editButton.type = "button";
                editButton.className = "edit-rider-button";
                editButton.textContent = "EDIT";

                editButton.addEventListener("click", function () {
                    editTeam(team.id);
                });


                const deleteButton = document.createElement("button");
                deleteButton.type = "button";
                deleteButton.className = "delete-rider-button";
                deleteButton.textContent = "DELETE";

                deleteButton.addEventListener("click", function () {
                    deleteTeam(team.id);
                });


                actionCell.appendChild(editButton);
                actionCell.appendChild(deleteButton);
                row.appendChild(actionCell);

                tableBody.appendChild(row);
            });
        }

        updateSummary();

        document.getElementById("teamTableNote").textContent =
            `Showing ${filteredTeams.length} of ${teams.length} team records.`;
    }


    // UPDATE SUMMARY
    function updateSummary() {

        document.getElementById("teamTotal").textContent = teams.length;

        const manufacturers = new Set(
            teams.map(function (team) {
                return team.manufacturer;
            })
        );

        document.getElementById("teamManufacturerTotal").textContent =
            manufacturers.size;
    }


    // CLEAR ERRORS
    function clearErrors() {

        document.querySelectorAll("#teamForm .rider-field-error")
            .forEach(function (error) {
                error.textContent = "";
            });
    }


    // OPEN ADD FORM
    function openAddForm() {

        teamForm.reset();
        teamId.value = "";

        clearErrors();

        modalTitle.innerHTML = 'ADD NEW <span>TEAM</span>';
        teamModal.classList.add("show");
    }


    // CLOSE FORM
    function closeForm() {

        teamModal.classList.remove("show");

        teamForm.reset();
        teamId.value = "";

        clearErrors();
    }


    // EDIT TEAM
    function editTeam(id) {

        const team = teams.find(function (item) {
            return item.id === id;
        });

        if (!team) return;

        clearErrors();

        teamId.value = team.id;
        teamName.value = team.name;
        teamManufacturer.value = team.manufacturer;
        teamRiderOne.value = team.riderOne;
        teamRiderTwo.value = team.riderTwo;

        modalTitle.innerHTML = 'EDIT <span>TEAM</span>';

        teamModal.classList.add("show");
    }


    // DELETE TEAM
    function deleteTeam(id) {

        const team = teams.find(function (item) {
            return item.id === id;
        });

        if (!team) return;

        const confirmed = confirm(
            `Are you sure you want to delete ${team.name}?`
        );

        if (confirmed) {

            teams = teams.filter(function (item) {
                return item.id !== id;
            });

            saveTeams();
            displayTeams();
        }
    }


    // VALIDATE FORM
    function validateTeamForm() {

        clearErrors();

        let valid = true;

        if (teamName.value.trim().length < 3) {
            document.getElementById("teamNameError").textContent =
                "Enter a valid team name.";
            valid = false;
        } else {

            const duplicate = teams.some(function (team) {
                return (
                    team.name.toLowerCase() === teamName.value.trim().toLowerCase() &&
                    String(team.id) !== teamId.value
                );
            });

            if (duplicate) {
                document.getElementById("teamNameError").textContent =
                    "This team already exists.";
                valid = false;
            }
        }

        if (teamManufacturer.value === "") {
            document.getElementById("teamManufacturerError").textContent =
                "Select a manufacturer.";
            valid = false;
        }

        if (teamRiderOne.value.trim().length < 2) {
            document.getElementById("teamRiderOneError").textContent =
                "Enter the first rider's name.";
            valid = false;
        }

        if (teamRiderTwo.value.trim().length < 2) {
            document.getElementById("teamRiderTwoError").textContent =
                "Enter the second rider's name.";
            valid = false;
        }

        if (
            teamRiderOne.value.trim().toLowerCase() ===
            teamRiderTwo.value.trim().toLowerCase() &&
            teamRiderOne.value.trim() !== ""
        ) {
            document.getElementById("teamRiderTwoError").textContent =
                "The two riders must be different.";
            valid = false;
        }

        return valid;
    }


    // SAVE OR UPDATE TEAM
    teamForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!validateTeamForm()) return;

        const existingId = teamId.value;

        const teamData = {
            id: existingId ? Number(existingId) : Date.now(),
            name: teamName.value.trim(),
            manufacturer: teamManufacturer.value,
            riderOne: teamRiderOne.value.trim(),
            riderTwo: teamRiderTwo.value.trim()
        };

        if (existingId) {

            teams = teams.map(function (team) {
                return team.id === Number(existingId) ? teamData : team;
            });

        } else {

            teams.push(teamData);

        }

        saveTeams();
        displayTeams();
        closeForm();

    });


    // EVENT LISTENERS
    addButton.addEventListener("click", openAddForm);

    closeButton.addEventListener("click", closeForm);

    cancelButton.addEventListener("click", closeForm);

    searchInput.addEventListener("input", displayTeams);

    manufacturerFilter.addEventListener("change", displayTeams);

    teamModal.addEventListener("click", function (event) {
        if (event.target === teamModal) {
            closeForm();
        }
    });


    // INITIAL DISPLAY
    displayTeams();

}
