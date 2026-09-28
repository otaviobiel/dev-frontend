const input = document.getElementById("inputTask");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", () => {

    const task = input.value.trim();

    if (task === "") {
        alert("Você não pode deixar a tarefa vazia seu preguiçoso! ");
        return;
    }

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkBtn"

    const newTask = document.createElement("span");
    newTask.textContent = task;

    li.appendChild(checkbox);
    li.appendChild(newTask);

    list.appendChild(li);

    input.value = "";

});