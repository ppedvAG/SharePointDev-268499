import { type Priority, type Task } from "../types/task.types";
// import {DateTime} from 'demo-app\\node_modules\\@types\\luxon\\src\\datetime.d.ts';


const taskList: Task[] = [];
const prioMapper: { [key: number]: Priority } = ["low", "default", "important"];

export function isDued(task: Task): boolean {
    if(!task.dueDate) {
        return false;
    }
    return false;
}

export function fullTitle(task: Task): string {
    // const relativeTime = task.dueDate ? DateTime.fromJSDate(task.dueDate).toRelative() : '';
    return `${task.title} (${10})`;
}

export function priorityFromNumber(number: number): Priority {
    return prioMapper[number];
}

export function addTaskItem(text:string, dueDate: Date | null, labels: string, priority: Priority): Task {
    const task: Task = {
        id: taskList.length + 1,
        userId: 0,
        title: text,
        labels: labels.split(","),
        completed: false,
        priority, 
        dueDate,
    };
    taskList.push(task);
    return task;
}