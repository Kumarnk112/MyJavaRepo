let users = [];
let editIndex = -1;

function addUser() {
    const input = document.getElementById("username");
    const name = input.value.trim();

    if (name === "") {
        alert("Please enter a name");
        return;
    }

    if (editIndex === -1) {
        users.push(name);
    } else {
        users[editIndex] = name;
        editIndex = -1;
    }

    input.value = "";
    displayUsers();
}

function displayUsers() {
    const table = document.getElementById("userTable");
    table.innerHTML = "";

    users.forEach((user, index) => {
        table.innerHTML += `
            <tr>
                <td>${user}</td>
                <td>
                    <button class="edit" onclick="editUser(${index})">Edit</button>
                    <button class="delete" onclick="deleteUser(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function editUser(index) {
    document.getElementById("username").value = users[index];
    editIndex = index;
}

function deleteUser(index) {
    users.splice(index, 1);
    displayUsers();
}