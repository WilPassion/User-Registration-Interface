// --------- READ ----------//
document.addEventListener("DOMContentLoaded", () => {
    const tbody = document.querySelector("#usersTable tbody");

    if (tbody) { // ------------>  verifies tag existence
        const users = JSON.parse(localStorage.getItem("users")) || [];

        users.forEach((user, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${user.name}</td>
                <td>${user.nationalID}</td>
                <td>${user.email}</td>
                <td>${user.birth}</td>
                <td>${user.gender}</td>
                <td>${user.phone}</td>
                <td><input type="checkbox" class="userCheckbox" data-index="${index}"></td>
            `;
            tbody.appendChild(row);  // /injects/ append data to the <tbody>
        });

        // --------- DELETE selected ----------//
        // add event to the "deleteSelected" button - 
        document.getElementById("deleteSelected").addEventListener("click", () => {

            // Selects only the checkboxes filled
            const checkboxes = document.querySelectorAll(".userCheckbox:checked"); 
            // Transforms checkboxes into an array and user's index in the original array
            const indexesToDelete = Array.from(checkboxes).map(cb => Number(cb.dataset.index));
            // Creates a new array (update Users) filtering users that are not in the index list to delete
            const updatedUsers = users.filter((_, index) => !indexesToDelete.includes(index));
            localStorage.setItem("users", JSON.stringify(updatedUsers));
            location.reload(); // update user data table

        });
    }
});