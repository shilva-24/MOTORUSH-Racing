
// =====================================
// MOTORUSH - RIDER MANAGEMENT
// =====================================

const riderForm = document.getElementById("riderForm");

if (riderForm) {

    const defaultRiders = [
        { id: 1, name: "Marc Marquez", number: 93, team: "Ducati Lenovo Team", manufacturer: "Ducati" },
        { id: 2, name: "Francesco Bagnaia", number: 63, team: "Ducati Lenovo Team", manufacturer: "Ducati" },
        { id: 3, name: "Pedro Acosta", number: 37, team: "Red Bull KTM Factory Racing", manufacturer: "KTM" },
        { id: 4, name: "Fabio Quartararo", number: 20, team: "Monster Energy Yamaha", manufacturer: "Yamaha" },
        { id: 5, name: "Jorge Martin", number: 89, team: "Aprilia Racing", manufacturer: "Aprilia" },
        { id: 6, name: "Marco Bezzecchi", number: 72, team: "Aprilia Racing", manufacturer: "Aprilia" },
        { id: 7, name: "Toprak Razgatlioglu", number: 7, team: "Prima Pramac Yamaha", manufacturer: "Yamaha" },
        { id: 8, name: "Alex Marquez", number: 73, team: "BK8 Gresini Racing", manufacturer: "Ducati" }
    ];

    const storageKey = "motorushRiders";

    let riders = JSON.parse(localStorage.getItem(storageKey));

    if (!Array.isArray(riders)) {
        riders = defaultRiders;
        saveRiders();
    }

    const tableBody = document.getElementById("riderTableBody");
    const searchInput = document.getElementById("riderSearch");
    const teamFilter = document.getElementById("teamFilter");
    const riderModal = document.getElementById("riderModal");

    const riderTotal = document.getElementById("riderTotal");
    const manufacturerTotal = document.getElementById("manufacturerTotal");

    const addButton = document.getElementById("addRiderButton");
    const closeButton = document.getElementById("closeRiderModal");
    const cancelButton = document.getElementById("cancelRiderButton");

    const riderId = document.getElementById("riderId");
    const riderName = document.getElementById("riderName");
    const riderNumber = document.getElementById("riderNumber");
    const riderTeam = document.getElementById("riderTeam");
    const riderManufacturer = document.getElementById("riderManufacturer");

    const modalTitle = document.getElementById("riderModalTitle");


    // SAVE DATA
    function saveRiders() {
        localStorage.setItem(storageKey, JSON.stringify(riders));
    }


    // DISPLAY RIDERS
    function displayRiders() {

        const searchText = searchInput.value.toLowerCase();
        const selectedManufacturer = teamFilter.value;

        const filteredRiders = riders.filter(function (rider) {

            const matchesSearch =
                rider.name.toLowerCase().includes(searchText) ||
                String(rider.number).includes(searchText) ||
                rider.team.toLowerCase().includes(searchText);

            const matchesManufacturer =
                selectedManufacturer === "" ||
                rider.manufacturer === selectedManufacturer;

            return matchesSearch && matchesManufacturer;
        });

        tableBody.innerHTML = "";

        if (filteredRiders.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-rider-message">
                        No matching rider records found.
                    </td>
                </tr>
            `;
        } else {

            filteredRiders.forEach(function (rider, index) {

                const row = document.createElement("tr");

                const values = [
                    index + 1,
                    rider.name,
                    "#" + rider.number,
                    rider.team,
                    rider.manufacturer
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
                    editRider(rider.id);
                });

                const deleteButton = document.createElement("button");
                deleteButton.type = "button";
                deleteButton.className = "delete-rider-button";
                deleteButton.textContent = "DELETE";
                deleteButton.addEventListener("click", function () {
                    deleteRider(rider.id);
                });

                actionCell.appendChild(editButton);
                actionCell.appendChild(deleteButton);
                row.appendChild(actionCell);

                tableBody.appendChild(row);
            });
        }

        updateSummary(filteredRiders);
        document.getElementById("riderTableNote").textContent =
            `Showing ${filteredRiders.length} of ${riders.length} rider records.`;
    }


    // UPDATE SUMMARY
    function updateSummary() {

        riderTotal.textContent = riders.length;

        const manufacturers = new Set(
            riders.map(function (rider) {
                return rider.manufacturer;
            })
        );

        manufacturerTotal.textContent = manufacturers.size;
    }


    // OPEN EMPTY FORM
    function openAddForm() {

        riderForm.reset();
        riderId.value = "";

        clearErrors();

        modalTitle.innerHTML = 'ADD NEW <span>RIDER</span>';
        riderModal.classList.add("show");
    }


    // CLOSE FORM
    function closeForm() {
        riderModal.classList.remove("show");
        riderForm.reset();
        riderId.value = "";
        clearErrors();
    }


    // EDIT RIDER
    function editRider(id) {

        const rider = riders.find(function (item) {
            return item.id === id;
        });

        if (!rider) return;

        clearErrors();

        riderId.value = rider.id;
        riderName.value = rider.name;
        riderNumber.value = rider.number;
        riderTeam.value = rider.team;
        riderManufacturer.value = rider.manufacturer;

        modalTitle.innerHTML = 'EDIT <span>RIDER</span>';
        riderModal.classList.add("show");
    }


    // DELETE RIDER
    function deleteRider(id) {

        const rider = riders.find(function (item) {
            return item.id === id;
        });

        if (!rider) return;

        const confirmed = confirm(
            `Are you sure you want to delete ${rider.name}?`
        );

        if (confirmed) {
            riders = riders.filter(function (item) {
                return item.id !== id;
            });

            saveRiders();
            displayRiders();
        }
    }


    // CLEAR FORM ERRORS
    function clearErrors() {
        document.querySelectorAll(".rider-field-error").forEach(function (error) {
            error.textContent = "";
        });
    }


    // FORM VALIDATION
    function validateRiderForm() {

        clearErrors();

        let valid = true;

        if (riderName.value.trim().length < 2) {
            document.getElementById("riderNameError").textContent =
                "Enter a valid rider name.";
            valid = false;
        }

        const number = Number(riderNumber.value);

        if (
            riderNumber.value.trim() === "" ||
            !Number.isInteger(number) ||
            number < 0 ||
            number > 99
        ) {
            document.getElementById("riderNumberError").textContent =
                "Enter a rider number from 0 to 99.";
            valid = false;
        } else {

            const duplicate = riders.some(function (rider) {
                return (
                    Number(rider.number) === number &&
                    String(rider.id) !== riderId.value
                );
            });

            if (duplicate) {
                document.getElementById("riderNumberError").textContent =
                    "This rider number is already in use.";
                valid = false;
            }
        }

        if (riderTeam.value.trim().length < 2) {
            document.getElementById("riderTeamError").textContent =
                "Enter a valid team name.";
            valid = false;
        }

        if (riderManufacturer.value === "") {
            document.getElementById("riderManufacturerError").textContent =
                "Select a manufacturer.";
            valid = false;
        }

        return valid;
    }


    // SAVE OR UPDATE RIDER
    riderForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!validateRiderForm()) return;

        const existingId = riderId.value;

        const riderData = {
            id: existingId ? Number(existingId) : Date.now(),
            name: riderName.value.trim(),
            number: Number(riderNumber.value),
            team: riderTeam.value.trim(),
            manufacturer: riderManufacturer.value
        };

        if (existingId) {

            riders = riders.map(function (rider) {
                return rider.id === Number(existingId) ? riderData : rider;
            });

        } else {

            riders.push(riderData);

        }

        saveRiders();
        displayRiders();
        closeForm();

    });


    // EVENT LISTENERS
    addButton.addEventListener("click", openAddForm);
    closeButton.addEventListener("click", closeForm);
    cancelButton.addEventListener("click", closeForm);

    searchInput.addEventListener("input", displayRiders);
    teamFilter.addEventListener("change", displayRiders);

    riderModal.addEventListener("click", function (event) {
        if (event.target === riderModal) {
            closeForm();
        }
    });


    // INITIAL DISPLAY
    displayRiders();

}
