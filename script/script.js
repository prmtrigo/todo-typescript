"use strict";
class Todo {
    constructor() {
        this.totalTasks = document.querySelectorAll(".task:not(.hide)").length;
    }
    //a diferença é tipar as coisas mesmo
    addTask(taskInput) {
        var _a;
        const template = (_a = document
            .querySelector(".task")) === null || _a === void 0 ? void 0 : _a.cloneNode(true);
        template.classList.remove("hide");
        const templateText = template.querySelector(".task-title");
        templateText.textContent = taskInput;
        const list = document.querySelector(".task-container");
        list.appendChild(template);
        this.addEvents();
        this.checkTask("add");
    }
    removeTask(task) {
        const parentEl = task.parentElement;
        if (parentEl) {
            parentEl.remove();
            this.checkTask("remove");
        }
    }
    completeTask(task) {
        task.classList.toggle("done");
    }
    addEvents() {
        const tasks = document.querySelectorAll(".task:not(.hide)");
        const lastTask = tasks[tasks.length - 1];
        if (lastTask) {
            const removeBtn = lastTask.querySelector(".fa-trash-alt");
            const doneBtn = lastTask.querySelector(".fa-check");
            if (removeBtn) {
                removeBtn.addEventListener("click", () => {
                    this.removeTask(removeBtn);
                });
            }
            if (doneBtn) {
                doneBtn.addEventListener("click", () => {
                    this.completeTask(doneBtn);
                });
            }
        }
    }
    checkTask(command) {
        const message = document.querySelector("#empty-tasks");
        if (!message)
            return;
        if (command === "add") {
            this.totalTasks += 1;
        }
        else if (command === "remove") {
            this.totalTasks -= 1;
        }
        if (this.totalTasks > 0) {
            message.classList.add("hide");
        }
        else {
            message.classList.remove("hide");
        }
    }
}
const todo = new Todo();
document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.querySelector("#add");
    const taskInput = document.querySelector("#task");
    if (addBtn && taskInput) {
        addBtn.addEventListener("click", (e) => {
            e.preventDefault();
            if (taskInput.value.trim() !== "") {
                todo.addTask(taskInput.value.trim());
                taskInput.value = "";
            }
        });
    }
});
