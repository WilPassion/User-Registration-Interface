// ---------CREATE ----------//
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

// CREATE USER
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("createUser").addEventListener("click", (e) => {
        e.preventDefault();

        const formData = getFormData();
        const newUser = createUser(formData);

        // Saving on local storage
        const users = JSON.parse(localStorage.getItem("users")) || [];
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        alert("User Registered!");
    });
});