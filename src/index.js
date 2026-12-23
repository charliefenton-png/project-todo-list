import "./styles.css";


function todos(title, details, dueDate) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.details = details;
  this.dueDate = dueDate;
}

let myProjects = [
  new todos('Default', 'default text', '11/11/3011'),
];


function addtodosToProjects(title, details, dueDate) {
  const Todos = new todos(title, details, dueDate);
  myProjects.push(Todos);
  return Todos;
}

addtodosToProjects('Default Two', 'default text Two', '11/11/3011')


function newProject() {
return new Array(new todos)
};

newProject('Default Three', 'default text Three', '11/11/3011')

console.log(myProjects)
