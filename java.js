
const container = document.getElementById("outputContainer");


function createCard(title, content){
    const card = document.createElement("div");
    card.className = "card";
    const h2 = document.createElement("h2");
    h2.innerText = title;
    const div = document.createElement("div");
    div.className = "output";
    div.innerText = content;
    card.appendChild(h2);
    card.appendChild(div);
    container.appendChild(card);
}


let person = {
    name: "nada",
    age: 20,
    city: "cairo"
};
person.job = "web developer";
delete person.city;
person.age = 15;
person.greet = function(){ return `My name is ${this.name}`; }
person.hobbies = ["art","swimming","reading"];
createCard("Q1 - Object", JSON.stringify(person, null, 2) + "\n" + person.greet());


let q2Result = "";
for(let key in person){
    q2Result += `${key}: ${person[key]}\n` + person.greet() + "\n";
}
createCard("Q2 - Loop Object", q2Result);


let q3Result = "Keys: " + Object.keys(person) + "\n" +
               "Values: " + Object.values(person) + "\n" +
               "Entries: " + JSON.stringify(Object.entries(person));
createCard("Q3 - Keys, Values, Entries", q3Result);


let copy = Object.assign({}, person);
let copy2 = {...person};
let merged = {...copy,...copy2};
createCard("Q4 - Copies & Merge", "Copy1: " + JSON.stringify(copy, null,2) + "\nCopy2: " + JSON.stringify(copy2,null,2) + "\nMerged: " + JSON.stringify(merged,null,2));

let people = [
    {name:"nada", age:20, job:"Engineer"},
    {name:"ahmed", age:15, job:"Doctor"},
    {name:"yasser", age:20, job:"Doctor"}
];
createCard("Q5 - People Array", "First person name: " + people[0].name + "\nJob: " + people[0].job);


let old30 = people.some(p => p.age>30);
createCard("Q6 - Any older than 30?", old30);


let HaveJob = people.every(p=>p.job && p.job !== "");
createCard("Q7 - Everyone has job?", HaveJob);


let q8Result = "";
people.forEach(p=>{ q8Result += `${p.name}: ${p.job}\n`;});
createCard("Q8 - Names & Jobs", q8Result);


let multiplyAge = people.map(p=>p.age);
createCard("Q9 - Ages", multiplyAge.join(", "));


let developers = people.filter(p=>p.job === "Developer");
createCard("Q10 - Developers", developers.length ? JSON.stringify(developers,null,2) : "No developers found");


let totalAge = people.reduce((sum,p)=>sum+p.age,0);
createCard("Q11 - Total Age", totalAge);


let firstDeveloper = developers.find(p=>p.job==="Developer");
createCard("Q12 - First Developer", firstDeveloper ? JSON.stringify(firstDeveloper,null,2) : "No developers found");
