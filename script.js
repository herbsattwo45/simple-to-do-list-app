// Wait until the HTML is fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get the important HTML elements by their IDs
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    // --- Add a new task ---
    function addTask() {
        // Get the text from the input field and remove extra spaces
        const taskText = taskInput.value.trim();

        // If the input is empty, do nothing
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        // 1. Create a new list item (<li>)
        const listItem = document.createElement('li');
        listItem.className = 'task-item'; // Add CSS class for styling

        // 2. Create the task text (<span>)
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText; // Set the text content

        // 3. Create the delete button (<button>)
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';

        // 4. Put the span and button inside the list item
        listItem.appendChild(taskSpan);
        listItem.appendChild(deleteBtn);

        // 5. Add the new list item to the task list (<ul>)
        taskList.appendChild(listItem);

        // 6. Clear the input field for the next task
        taskInput.value = '';

        // --- Mark a task as completed ---
        taskSpan.addEventListener('click', () => {
            // toggle adds the class if it's not there, and removes it if it is.
            listItem.classList.toggle('completed');
        });

        // --- Delete a task ---
        deleteBtn.addEventListener('click', () => {
            // Removes the entire list item (<li>) from the task list (<ul>)
            taskList.removeChild(listItem);
        });
    }

    // Listen for a click on the "Add" button
    addTaskBtn.addEventListener('click', addTask);

    // Also allow adding a task by pressing the "Enter" key
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

});