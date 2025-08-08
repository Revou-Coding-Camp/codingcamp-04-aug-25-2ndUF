let todoList = [];

function validateForm() {
    const todoInput = document.getElementById("todoInput").value;
    const dateInput = document.getElementById("dateInput").value;

    if (todoInput === "" || dateInput === "") {
        alert("Please enter a To Do List and Date.");
    }
    else if (todoInput.length < 3) {
        alert("Please enter a To Do List with at least 3 characters.");
    }
    else if (todoInput.length > 40) {
        alert("Please enter a To Do List with no more than 40 characters.");
    }
    else {
        AddTodo(todoInput, dateInput);
        document.getElementById("todoInput").value = "";
        document.getElementById("dateInput").value = "";
    }
    
}

function AddTodo(todo, date){
    const todoItem = {
        Task: todo,
        Date: date,
    };
    todoList.push(todoItem);
    displayTodos();
}

function displayTodos(){
    const todoListElement = document.getElementById("to_do_list_data");
    todoListElement.innerHTML = ""; // Clear the list before displaying
    todoList.forEach((todoItem) => {
        const todoElement = document.createElement("tr");
        todoElement.innerHTML = `
            <td>${todoItem.Task}</td> 
            <td>${todoItem.Date}</td>
            <td>Active</td>
            <td>Finish before Due Date!</td>`;
        todoListElement.appendChild(todoElement);
    });
}

function filterTodos() {
    // To filter the todo list based on user input
    const todoListElement = document.getElementById("to_do_list_data");
    todoListElement.innerHTML = "";

    const filterType = prompt("Filter by 'Task' or 'Date'?").toLowerCase();

    let filtered = [];
    if (filterType === "task") {
        const filterValue = prompt("Enter task keyword: ").toLowerCase();
        filtered = todoList.filter(todoItem =>
            todoItem.Task.toLowerCase().includes(filterValue)
        );
    } else if (filterType === "date") {
        const filterValue = prompt("Enter date (YYYY-MM-DD): ");
        filtered = todoList.filter(todoItem =>
            todoItem.Date.includes(filterValue)
        );
    } 
    
    else {
        alert("Invalid filter type. Please enter 'Task' or 'Date'.");
        if (todoList.length === 0) {
        todoListElement.innerHTML = "<tr><td colspan='4'>No Task Found</td></tr>";
    }
        else {
        displayTodos();
        return;
        }
    }

    if (filtered.length === 0) {
        todoListElement.innerHTML = "<tr><td colspan='4'>No Task Found</td></tr>";
    }

    filtered.forEach((todoItem) => {
        const todoElement = document.createElement("tr");
        todoElement.innerHTML = `
            <td>${todoItem.Task}</td> 
            <td>${todoItem.Date}</td>
            <td>Active</td>
            <td>Finish before Due Date!</td>`;
        todoListElement.appendChild(todoElement);
    });
}

function clearTodos() {
    // Clear the displayed todo list and reset it to default
    todoList = [];
    displayTodos();
    if (todoList.length === 0) {
        const todoListElement = document.getElementById("to_do_list_data");
        todoListElement.innerHTML = document.createElement("tr");
        todoListElement.innerHTML = "<td colspan='4'>No Task Found</td>";
    }
}