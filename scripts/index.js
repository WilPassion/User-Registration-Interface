// --------- CREATE and UPDATE ----------//
// GET DATA FROM DOM
const getFormData = () => {
    return {
        name: document.getElementById("userName").value.trim(),
        nationalID: document.getElementById("userGovId").value.trim(),
        email: document.getElementById("userEmail").value.trim(),
        birth: document.getElementById("userBirth").value.trim(),
        gender: document.getElementById("userGender").value,
        phone: document.getElementById("userCountryCode").value + " " + document.getElementById("userPhone").value.trim()
    };
};

// FACTORY USER
const createUser = ({ name, nationalID, email, birth, gender, phone }) => ({
    name,
    nationalID,
    email,
    birth,
    gender,
    phone
});

// CLEAR FORM FIELDS
const clearFormFields = () => {
    document.getElementById("userName").value = "";
    document.getElementById("userGovId").value = "";
    document.getElementById("userEmail").value = "";
    document.getElementById("userBirth").value = "";
    document.getElementById("userGender").value = "";
    document.getElementById("userPhone").value = "";
};

// CREATE user if doesn't exist - or update user data registration 
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("createUser").addEventListener("click", (e) => {
        e.preventDefault();

        const formData = getFormData();
        const newUser = createUser(formData);

        // Retrieves the list of users from localStorage. If there are none, it initializes as an empty array.
        const users = JSON.parse(localStorage.getItem("users")) || [];

        // Verify user existence
        const existingIndex = users.findIndex(user => user.nationalID === newUser.nationalID);
        
        if (existingIndex !== -1) { // findIndex finds index != - 1 -> There's a user, execute the conditional

            // There is a user 
            const confirmUpdate = confirm("User already registered. Do you want to update the record?");

            if (confirmUpdate) {

                // CONFIRMATION -> Update user data registration
                users[existingIndex] = newUser; // Update the old user data with the newUser
                localStorage.setItem("users", JSON.stringify(users)); // save the the newUser converting back to string in the localStorage 
                alert("User updated successfully!");

            } else {

                // Canceling... 
                alert("User update canceled.");
            }
            
        } else {
            // Creating user...
            users.push(newUser); // Push the non-existent user 
            localStorage.setItem("users", JSON.stringify(users));
            alert("User registered successfully!");
            clearFormFields();
        }
    });
});