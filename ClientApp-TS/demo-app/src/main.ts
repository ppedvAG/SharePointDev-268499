// import './style.css'

// const appElement = document.querySelector<HTMLDivElement>('#app');
// appElement!.innerHTML = "<p>Hello World!</p>";

// // Primitive Datentypen: string, number, boolean, null, undefined, symbol, bigint 
// let name: string = "Klaus";
// let age: number = 42;
// let isStudent: boolean = false;
// let nullableValue: null = null;
// let undefinedValue: undefined = undefined;
// let symbolValue: symbol = Symbol("unique");
// let bigIntValue: bigint = 9007199254740991n;

// // Objekte: Interfaces und Types

// interface ToDo {
//   id: number;
//   title: string;
//   description?: string; // optionales Feld
//   completed: boolean;
// };

// type ToDoType = {
//   id: number;
//   title: string;
//   description?: string; // optionales Feld
//   completed: boolean;
// };

// // Arrays 

// let zahlen: number[] = [1,2,3,4,5];
// // join verbindet die Elemente eines Arrays zu einem String mit einem Trennzeichen
// appElement!.innerHTML += "<p>Zahlen: " + zahlen.join(", ") + "</p>";  

// zahlen[0] = 10; // Ändern des ersten Elements
// appElement!.innerHTML += "<p>Geänderte Zahlen: " + zahlen.join(", ") + "</p>";

// // Array von Interface
// let toDoList: ToDo[] = [];
// toDoList.push({id: 1, title: "Einkaufen", description: "Milch, Brot, Eier", completed: false});
// toDoList.push({id: 2, title: "Aufräumen",  completed: true});

// // Array von Type
// let toDoTypeList: ToDoType[] = [];
// toDoTypeList.push({id: 1, title: "Einkaufen", description: "Milch, Brot, Eier", completed: false});
// toDoTypeList.push({id: 2, title: "Aufräumen",  completed: true});

// // Array durchlaufen
// // forEach speichert jedes Element vorübergehen in die Laufvariable "todo", die kann dann im Body verwendet werden.
// toDoList.forEach(todo => {
//   // mit den hochkommas `` können wir Variablen direkt im String mit ${} verwenden
//   appElement!.innerHTML += `<p>${todo.title}: ${todo.description? todo.description:''} ${todo.completed ? 'Ja' : 'Nein'}</p>`;
// })

// toDoTypeList.forEach(todo => {
//   // mit normalen Hochkommas ''/"" müssen wir die Variablen mit + verketten
//   appElement!.innerHTML += "<p>" + todo.title + ": " + (todo.description ? todo.description : '') + " " + (todo.completed ? 'Ja' : 'Nein') + "</p>";
// })


// // Typ-Aliase um Standartwerte festzulegen für ToDo
// const newToDoAlias: ToDo = {
//   id: 0,
//   title: "undefinded",
//   completed: false
// };

// let todo = newToDoAlias;
// todo.completed = true;
// todo.title = "Spaziergang im Wald";
// todo.description = "Im Wald wandern";
// toDoList.push(todo);


import "./style.css";

// Wir definieren die Typinformationen in einem Array für die Prüfung
// der Überladung, da diese Informationen zur Laufzeit entfernt werden würden.
// verschwinden und wir somit keine Prüfung in der Überladung vornehmen können.
import { type InputType, type Task, type Priority, inputTypes } from "./types/task.types.ts";
import { createElement, drawForm } from "./services/render.service.ts";


const appRoot = document.querySelector<HTMLDivElement>("#app")!;
if(!appRoot) {
    throw new Error("Root element not found");
}

createElement(appRoot, "h1", "Hello Todo-List!");
const todoList = createElement(appRoot, "ul") as HTMLUListElement;
const form = createElement(appRoot, "form") as HTMLFormElement;
drawForm(form, todoList);





