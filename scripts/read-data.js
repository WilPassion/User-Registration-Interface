// --------- READ ----------//
document.addEventListener("DOMContentLoaded", () => {
    const tbody = document.querySelector("#usersTable tbody");

    if (tbody) {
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
            tbody.appendChild(row);
        });

        // --------- DELETE selected ----------//
        document.getElementById("deleteSelected").addEventListener("click", () => {
            const checkboxes = document.querySelectorAll(".userCheckbox:checked");
            const indexesToDelete = Array.from(checkboxes).map(cb => Number(cb.dataset.index));

            const updatedUsers = users.filter((_, index) => !indexesToDelete.includes(index));

            localStorage.setItem("users", JSON.stringify(updatedUsers));
            location.reload(); // update user data table
        });
    }
});
