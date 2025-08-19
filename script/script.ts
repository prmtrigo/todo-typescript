class Todo {
  //como é TypeScript, algumas coisas já vão mudar aqui
  private totalTasks: number;

  constructor() {
    this.totalTasks = document.querySelectorAll(".task:not(.hide)").length;
  }

  //a diferença é tipar as coisas mesmo
  public addTask(taskInput: string): void {
    const template = document
      .querySelector(".task")
      ?.cloneNode(true) as HTMLElement;
    template.classList.remove("hide");

    const templateText = template.querySelector(".task-title") as HTMLElement;
    templateText.textContent = taskInput;

    const list = document.querySelector(".task-container") as HTMLElement;
    list.appendChild(template);

    this.addEvents();
    this.checkTask("add");
  }

  public removeTask(task: HTMLElement): void {
    const parentEl = task.parentElement;
    if (parentEl) {
      parentEl.remove();
      this.checkTask("remove");
    }
  }

  public completeTask(task: HTMLElement): void {
    task.classList.toggle("done");
  }

  private addEvents(): void {
    const tasks = document.querySelectorAll(".task:not(.hide)");
    const lastTask = tasks[tasks.length - 1] as HTMLElement;

    if (lastTask) {
      const removeBtn = lastTask.querySelector(".fa-trash-alt") as HTMLElement;
      const doneBtn = lastTask.querySelector(".fa-check") as HTMLElement;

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

  private checkTask(command: "add" | "remove"): void {
    const message = document.querySelector("#empty-tasks") as HTMLElement;
    if (!message) return;

    if (command === "add") {
      this.totalTasks += 1;
    } else if (command === "remove") {
      this.totalTasks -= 1;
    }

    if (this.totalTasks > 0) {
      message.classList.add("hide");
    } else {
      message.classList.remove("hide");
    }
  }
}

const todo = new Todo();

document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.querySelector("#add") as HTMLElement;
  const taskInput = document.querySelector("#task") as HTMLInputElement;

  if (addBtn && taskInput) {
    addBtn.addEventListener("click", (e: Event) => {
      e.preventDefault();
      if (taskInput.value.trim() !== "") {
        todo.addTask(taskInput.value.trim());
        taskInput.value = "";
      }
    });
  }
});
