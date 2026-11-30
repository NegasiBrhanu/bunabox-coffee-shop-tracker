function greetStudent(name) {
    console.log("welcome",name);
    
}
function registerStudent(callback){
    console.log("student registeration completed");

    callback("maya");
}
registerStudent(greetStudent);