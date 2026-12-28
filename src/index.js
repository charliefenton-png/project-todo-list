import "./styles.css";
/* import checkMArkImg from "/images/check-circle.svg"; */


function todos(title, details, dueDate) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.details = details;
  this.dueDate = dueDate;
}

let myDefaultProject = [
  new todos('Default', 'default text', '11/11/3011'),
];

let newProject = [
  new todos()
];


function addtodosToDefaultProject(title, details, dueDate) {
  const Todos = new todos(title, details, dueDate);
  myDefaultProject.push(Todos);
  return Todos;
}

function addtodosToNewProjects(title, details, dueDate) {
  const Todos = new todos(title, details, dueDate);
  newProject.push(Todos);
  return Todos;
}



addtodosToDefaultProject('default three', 'default text three', '01/01/0001')
addtodosToNewProjects('default four', 'default text four', '02/02/0002')


console.log(myDefaultProject)
console.log(newProject)


 /* const img = document.createElement("img");
  img.src = checkMArkImg;
  img.alt = "A checkmark";
  img.width = 30; */