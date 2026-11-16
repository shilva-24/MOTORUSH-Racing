
// =====================================
// MOTORUSH - USER MANAGEMENT
// =====================================

const userForm = document.getElementById("userForm");

if (userForm) {

    const storageKey = "motorushUsers";

    const defaultUsers = [
        {
            id: 1001,
            name: "Aarav Patel",
            email: "aarav@example.com",
            phone: "9876543210",
            password: "Aarav@123",
            joined: "2026-08-12",
            status: "Active",
            role: "client"
        },
        {
            id: 1002,
            name: "Diya Shah",
            email: "diya@example.com",
            phone: "9876543211",
            password: "Diya@123",
            joined: "2026-08-15",
            status: "Active",
            role: "client"
        },
        {
            id: 1003,
            name: "Rohan Mehta",
            email: "rohan@example.com",
            phone: "9876543212",
            password: "Rohan@123",
            joined: "2026-08-20",
            status: "Inactive",
            role: "client"
        },
        {
            id: 1004,
            name: "Anaya Desai",
            email: "anaya@example.com",
            phone: "9876543213",
            password: "Anaya@123",
            joined: "2026-09-02",
            status: "Active",
            role: "client"
        },
        {
            id: 1005,
            name: "Vivaan Joshi",
            email: "vivaan@example.com",
            phone: "9876543214",
            password: "Vivaan@123",
            joined: "2026-09-10",
            status: "Active",
            role: "client"
        }
    ];

    let users = [];

    try {
        const savedUsers = JSON.parse(localStorage.getItem(storageKey));

        if (Array.isArray(savedUsers)) {
            users = savedUsers;
        } else {
            users = defaultUsers;
            saveUsers();
        }

    } catch (error) {
        users = defaultUsers;
        saveUsers();
    }


    // ELEMENTS

    const tableBody = document.getElementById("userTableBody");
    const searchInput = document.getElementById("userSearch");
    const statusFilter = document.getElementById("userStatusFilter");

    const userModal = document.getElementById("userModal");

    const addButton = document.getElementById("addUserButton");
    const closeButton = document.getElementById("closeUserModal");
    const cancelButton = document.getElementById("cancelUserButton");

    const userId = document.getElementById("userId");
    const userName = document.getElementById("userName");
    const userEmail = document.getElementById("userEmail");
    const userPhone = document.getElementById("userPhone");
    const userJoined = document.getElementById("userJoined");
    const userStatus = document.getElementById("userStatus");

    const modalTitle = document.getElementById("userModalTitle");


    // SAVE USERS

    function saveUsers() {
        localStorage.setItem(storageKey, JSON.stringify(users));
    }


    // FORMAT DATE

    function formatDate(dateValue) {

        if (!dateValue) return "—";

        const parts = dateValue.split("-");

        if (parts.length !== 3) return dateValue;

        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }


    // UPDATE SUMMARY

    function updateSummary() {

        const activeUsers = users.filter(function (user) {
            return user.status === "Active";
        }).length;

        const inactiveUsers = users.filter(function (user) {
            return user.status === "Inactive";
        }).length;

        document.getElementById("userTotal").textContent =
            String(users.length).padStart(2, "0");

        document.getElementById("activeUserTotal").textContent =
            String(activeUsers).padStart(2, "0");

        document.getElementById("inactiveUserTotal").textContent =
            String(inactiveUsers).padStart(2, "0");
    }


    // DISPLAY USERS

    function displayUsers() {

        const searchText = searchInput.value.toLowerCase().trim();
        const selectedStatus = statusFilter.value;

        const filteredUsers = users.filter(function (user) {

            const searchableText = [
                user.name,
                user.email,
                user.phone,
                user.id
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(searchText);

            const matchesStatus =
                selectedStatus === "" ||
                user.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });

        tableBody.innerHTML = "";

        if (filteredUsers.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="empty-rider-message">
                        No matching user records found.
                    </td>
                </tr>
            `;

        } else {

            filteredUsers.forEach(function (user) {

                const row = document.createElement("tr");

                const values = [
                    "#" + user.id,
                    user.name,
                    user.email,
                    user.phone,
                    formatDate(user.joined)
                ];

                values.forEach(function (value) {

                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);

                });


                // STATUS

                const statusCell = document.createElement("td");

                const statusBadge = document.createElement("span");

                statusBadge.className =
                    user.status === "Active"
                        ? "race-status-badge completed"
                        : "race-status-badge upcoming";

                statusBadge.textContent = user.status;

                statusCell.appendChild(statusBadge);
                row.appendChild(statusCell);


                // ACTIONS

                const actionCell = document.createElement("td");

                actionCell.className = "rider-action-cell";


                // EDIT BUTTON

                const editButton = document.createElement("button");

                editButton.type = "button";
                editButton.className = "edit-rider-button";
                editButton.textContent = "EDIT";

                editButton.addEventListener("click", function () {
                    editUser(user.id);
                });


                // ACTIVATE / DEACTIVATE BUTTON

                const statusButton = document.createElement("button");

                statusButton.type = "button";
                statusButton.className = "edit-rider-button";

                statusButton.textContent =
                    user.status === "Active" ? "DEACTIVATE" : "ACTIVATE";

                statusButton.addEventListener("click", function () {
                    toggleUserStatus(user.id);
                });


                // DELETE BUTTON

                const deleteButton = document.createElement("button");

                deleteButton.type = "button";
                deleteButton.className = "delete-rider-button";
                deleteButton.textContent = "DELETE";

                deleteButton.addEventListener("click", function () {
                    deleteUser(user.id);
                });


                actionCell.appendChild(editButton);
                actionCell.appendChild(statusButton);
                actionCell.appendChild(deleteButton);

                row.appendChild(actionCell);

                tableBody.appendChild(row);

            });

        }

        updateSummary();

        document.getElementById("userTableNote").textContent =
            `Showing ${filteredUsers.length} of ${users.length} user records.`;
    }


    // CLEAR ERRORS

    function clearErrors() {

        document.querySelectorAll("#userForm .rider-field-error")
            .forEach(function (error) {
                error.textContent = "";
            });
    }


    // GENERATE TEMPORARY PASSWORD

    function generateTemporaryPassword() {

        return "MR" +
            Math.random().toString(36).slice(2, 8) +
            "aA9!";
    }


    // OPEN ADD FORM

    function openAddForm() {

        userForm.reset();

        userId.value = "";

        clearErrors();

        modalTitle.innerHTML = 'ADD NEW <span>USER</span>';

        userJoined.value = new Date().toISOString().split("T")[0];

        userStatus.value = "Active";

        userModal.classList.add("show");
    }


    // CLOSE FORM

    function closeForm() {

        userModal.classList.remove("show");

        userForm.reset();

        userId.value = "";

        clearErrors();
    }


    // EDIT USER

    function editUser(id) {

        const user = users.find(function (item) {
            return String(item.id) === String(id);
        });

        if (!user) return;

        clearErrors();

        userId.value = user.id;
        userName.value = user.name;
        userEmail.value = user.email;
        userPhone.value = user.phone;
        userJoined.value = user.joined;
        userStatus.value = user.status;

        modalTitle.innerHTML = 'EDIT <span>USER</span>';

        userModal.classList.add("show");
    }


    // ACTIVATE / DEACTIVATE USER

    function toggleUserStatus(id) {

        const user = users.find(function (item) {
            return String(item.id) === String(id);
        });

        if (!user) return;

        user.status =
            user.status === "Active" ? "Inactive" : "Active";

        saveUsers();

        displayUsers();
    }


    // DELETE USER

    function deleteUser(id) {

        const user = users.find(function (item) {
            return String(item.id) === String(id);
        });

        if (!user) return;

        const confirmed = confirm(
            `Are you sure you want to delete ${user.name}'s account record?`
        );

        if (confirmed) {

            users = users.filter(function (item) {
                return String(item.id) !== String(id);
            });

            saveUsers();

            displayUsers();

            alert("User deleted successfully.");
        }
    }


    // VALIDATE USER FORM

    function validateUserForm() {

        clearErrors();

        let valid = true;

        const nameValue = userName.value.trim();
        const emailValue = userEmail.value.trim();
        const phoneValue = userPhone.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^[0-9]{10}$/;


        // NAME VALIDATION

        if (!/^[A-Za-z\s.'-]{3,60}$/.test(nameValue)) {

            document.getElementById("userNameError").textContent =
                "Enter a valid name (3–60 characters).";

            valid = false;
        }


        // EMAIL VALIDATION

        if (!emailPattern.test(emailValue)) {

            document.getElementById("userEmailError").textContent =
                "Enter a valid email address.";

            valid = false;

        } else {

            const duplicateEmail = users.some(function (user) {

                return (
                    user.email.toLowerCase() === emailValue.toLowerCase() &&
                    String(user.id) !== String(userId.value)
                );

            });

            if (duplicateEmail) {

                document.getElementById("userEmailError").textContent =
                    "This email address is already registered.";

                valid = false;
            }
        }


        // PHONE VALIDATION

        if (!phonePattern.test(phoneValue)) {

            document.getElementById("userPhoneError").textContent =
                "Enter a valid 10-digit phone number.";

            valid = false;
        }


        // JOINED DATE VALIDATION

        if (!userJoined.value) {

            document.getElementById("userJoinedError").textContent =
                "Select the joining date.";

            valid = false;

        } else {

            const selectedDate = new Date(userJoined.value + "T00:00:00");
            const today = new Date();

            today.setHours(0, 0, 0, 0);

            if (selectedDate > today) {

                document.getElementById("userJoinedError").textContent =
                    "Joining date cannot be in the future.";

                valid = false;
            }
        }


        // STATUS VALIDATION

        if (userStatus.value === "") {

            document.getElementById("userStatusError").textContent =
                "Select an account status.";

            valid = false;
        }

        return valid;
    }


    // SAVE OR UPDATE USER

    userForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!validateUserForm()) return;

        const existingId = userId.value;

        if (existingId) {

            // UPDATE EXISTING USER
            // Preserve password and role.

            users = users.map(function (user) {

                if (String(user.id) === String(existingId)) {

                    return {
                        ...user,
                        name: userName.value.trim(),
                        email: userEmail.value.trim(),
                        phone: userPhone.value.trim(),
                        joined: userJoined.value,
                        status: userStatus.value
                    };

                }

                return user;
            });

            saveUsers();

            displayUsers();

            closeForm();

            alert("User details updated successfully.");

        } else {

            // CREATE NEW CLIENT ACCOUNT

            const temporaryPassword = generateTemporaryPassword();

            const newUser = {

                id: Date.now(),
                name: userName.value.trim(),
                email: userEmail.value.trim(),
                phone: userPhone.value.trim(),
                password: temporaryPassword,
                joined: userJoined.value,
                status: userStatus.value,
                role: "client"

            };

            users.push(newUser);

            saveUsers();

            displayUsers();

            closeForm();

            alert(
                "New client account created successfully!\n\n" +
                "Email: " + newUser.email +
                "\nTemporary Password: " + temporaryPassword +
                "\n\nPlease share these login details with the user."
            );

        }

    });


    // EVENT LISTENERS

    addButton.addEventListener("click", openAddForm);

    closeButton.addEventListener("click", closeForm);

    cancelButton.addEventListener("click", closeForm);

    searchInput.addEventListener("input", displayUsers);

    statusFilter.addEventListener("change", displayUsers);

    userModal.addEventListener("click", function (event) {

        if (event.target === userModal) {
            closeForm();
        }

    });


    // INITIAL DISPLAY

    displayUsers();

}
