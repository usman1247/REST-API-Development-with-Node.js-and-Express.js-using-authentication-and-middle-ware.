const form = document.getElementById("userForm");
const userList = document.getElementById("userList");

let editId = null;


// Load users
window.onload = getUsers;


// Add / Update User
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };


    let response;


    try {

        if (editId) {

            response = await fetch(`/users/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            });

            editId = null;


        } else {

            response = await fetch("/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            });

        }


        const data = await response.json();

        console.log("Server Response:", data);


        if (!response.ok) {

            if (data.errors) {

                alert(
                    data.errors
                    .map(error => error.msg)
                    .join("\n")
                );

            } else {

                alert(data.message || "Error occurred");

            }

            return;
        }


        alert("User saved successfully");

        form.reset();

        getUsers();


    } catch(error) {

        console.log(error);
        alert("Server connection error");

    }

});



// Get Users
async function getUsers(){

    const response = await fetch("/users");

    const users = await response.json();


    userList.innerHTML = "";


    users.forEach(user => {

        userList.innerHTML += `

        <div style="border:1px solid #ccc;padding:10px;margin:10px">

            <h3>${user.name}</h3>

            <p>${user.email}</p>


            <button onclick="editUser('${user._id}','${user.name}','${user.email}')">
                Edit
            </button>


            <button onclick="deleteUser('${user._id}')">
                Delete
            </button>

        </div>

        `;

    });

}



// Delete User
async function deleteUser(id){

    await fetch(`/users/${id}`, {
        method:"DELETE"
    });


    getUsers();

}



// Edit User
function editUser(id,name,email){

    editId = id;


    document.getElementById("name").value = name;

    document.getElementById("email").value = email;

}