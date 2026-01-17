







// ==================================
let num = 18
if(num >= 18 ){
console.log("you can marry");
}
else{
    console.log("Sorry:: you need  more age to pass marrege aprovela");
}
// ==================================
// ==================================
let gender = "Male"
let incom = "50000"
let area = "Dhaka"

if(gender == "Male"){
  if(incom >= 50000){
  if(area == "Dhaka"){
console.log("Congratulation ............you are perfact for the work");
  }
  else{
    console.log("Error:: We need worker from dhaka city");
  }
}
else{
    console.log("Error::Requarying your salry isn't macth");
}
}
else{
    console.log("Error::We are looking for male candidate")  ;
}
// ==================================
// ==================================
let marks = 81

if (marks < 0 || marks > 100) {
    console.log("Error::you cannot write this type of formate number");
}
else if(marks >= 33 && marks <= 39){
console.log("you got D gerad");
}
else if(marks >= 40 && marks <= 49){
console.log("you got C gerad");
}
else if(marks >= 50 && marks <= 59){
console.log("you got B gerad");
}
else if(marks >= 60 && marks <= 69){
console.log("you got A- gerad");
}
else if(marks >= 70 && marks <= 79){
console.log("you got A gerad");
}
else if(marks >= 80 && marks <= 100){
console.log("you got A+ gerad");
}
else{
    console.log("you are fail");
}
// ==================================
// ==================================
let email = ".....4612@gmail.com"
if(email == ".....4612@gmail.com"){
console.log("Email macth");
console.log("This email alrady exijist");
}
else{
    console.log("your email is in valide");
}
// ==================================
// ==================================
let password = 333333
if(password == 333333){
    console.log("password right");
    console.log("This password alrady exijist");
}
else{
    console.log("your password was incorrect");
}
// ============================
for( let i=1; i < 11; i++){
    console.log(i);
}
let namtaNumber = 5

for( let i=1; i < 11; i++){
    console.log(namtaNumber + " " + "x" + " " + i + " " + "=" + " " + namtaNumber*i);
}
for( let i=1; i < 11; i++){
    let w = namtaNumber + " " + "x" + " " + i + " " + "=" + " " + namtaNumber*i
    console.log(w);
}
for( let i=1; i < 11; i++){
    
    console.log(`${namtaNumber} x ${i} = ${namtaNumber*i}`);
}

// =============================================
let x = {
    name:"sumit",
    area:"dhaka",
    age:20
}

console.log(`My name is: ${x.name} `);
console.log(`My area is: ${x.area} `);
console.log(`My age is: ${x.age} `);
let y = {
    name:"sumit",
    area:"dhaka",
    age:20
}

console.log(y.name);
console.log(y.area);
console.log(y.age);
// =============================================
// =============================================


let a =[10,20,30,40,50,];
console.log(a)
console.log(a[2]);

let b = [
    {name:"anik",age:30},
    {name:"amit",age:20},
    {name:"amit2",age:25}
]
console.log(b);
let c = [
    {name:"anik",age:30},
    {name:"amit",age:20},
    {name:"amit2",age:25}
]
console.log(b[0].name);
console.log(b[1].name);
console.log(b[2].name);
 
// =============================================
// =============================================

let tems ={
    teamsOne:{
        name:"manik",
        age:50,
        
    },
 teamsTwo:{
        name:"radha",
        age:50,

    },
};
console.log(tems);
console.log(tems.teamsOne.name);
console.log(tems.teamsTwo.name);
// =============================================
// =============================================

function t () {
    
    let c = [
    {name:"anik",age:30},
    {name:"amit",age:20},
    {name:"amit2",age:25}
]
console.log(b[0].name);
console.log(b[1].name);
console.log(b[2].name);
}
t ()
// =============================================
// =============================================

let u = 5
u == 5 ? console.log(`condition true`) : console.log(`condtion fails`);

// =============================================
let h = 10
if (h <= 10) {
  console.log(`child`);
  
    
}
else{
    console.log(`big`);
    
}
let l = () => {
    let l = 5;
    console.log(l);
    
}
l()
for(let i=2; i<10; i++){
console.log(i);


if(i%2 === 0){
console.log(`it ${i} is a  even number`);
 
}
else{
    console.log(`it ${i} is odd number`);
    
}

}
let arr = [20, 39, 50, 60, 70, 80];

for (let i = 0; i < arr.length; i++) {  
    console.log(arr[i]);
}
arr.map((arr)=>{
console.log(arr);

})
let m = 25
if(m == 1){
  console.log(`you are nwe bron baby `);
}
else if(m <= 10){
    console.log(`you are child`);
    }
else if(m >= 11 && m <= 20 ){
    console.log(`you are adult`);
    

    }
else if(m >= 21 && m <= 30 ){
    console.log(`you are jobok`);
    

    }
else if(m >= 31 && m <= 40 ){
    console.log(`you are midjobok`);
    

    }
else if(m >=41  && m <= 50 ){
    console.log(`you are old`);
    

    }

else{
console.log(`you are not humane`);

}









