//Alert Name
document.getElementById("Alert Name").onclick = function() {
    /*--let firstname = "Muhammad Talha"
    let lastname = "Shoaib"
    let fullname = firstname + " " + lastname

    alert(fullname);--*/
    prompt("Full Name");
    alert("Thanks for Submitted Your Name.")
}


//Alert Number
document.getElementById("Alert Number").onclick = function() {
    prompt("Your Age");
    alert("Thanks for submitted your age.")
}





//Sum 2 Numbers
document.getElementById("Sum 2 Numbers").onclick = function() {
    let num1 = 2;
    let num2 = 3;
    let sum = num1 + num2;

    document.getElementById("output").innerHTML = "<p class= 'text-center'>" + sum + "</p>"
    let statement = "let num1 = " + num1 + ";<br>let num2 = " + num2 + ";<br>let sum = num1 + num2;"
    document.getElementById("orignal").innerHTML = statement;
    
}



//Variable Name
document.getElementById("Variable Name").onclick = function() {
    let html = "<ul><li>A variable name can't contain any variable.</li><li>A variable name can contain only letters, numbers, dollor sign and underscore.</li><li>Through a variable name can't be any of javasvript keywords' It can contain any keywords. <br> For example: <code>User Alert</code> and <code>myvar</code> are legal</li></ul>"
    document.getElementById("output").innerHTML = html;
    let number = 1234
    document.getElementById("orignal").innerHTML = number;
}



//Substract 2 Numbers
document.getElementById("Substract 2 Numbers").onclick = function() {
    let num1 = 3;
    let num2 = 4;
    let sub = num1 - num2;

    document.getElementById("output").innerHTML = sub;
    let statement = "let num1 = " + num1 + ";<br>let num2 = " + num2 + ";<br>let sub = num1 - num2";
    document.getElementById("orignal").innerHTML = statement;
}


//Multiply 2 Numbers
document.getElementById("Multiply 2 Numbers").onclick = function() {
    let num1 = 5;
    let num2 = 8;
    let mul = 5 * 8;

    document.getElementById("output").innerHTML = mul;
    let statement = "let num1 = " + num1 + ";<br>let num2 = " + num2 + ";<br>let mul = num1 * num2";
    document.getElementById("orignal").innerHTML = statement;
}



//divide 2 Numbers
document.getElementById("divide 2 Numbers").onclick = function() {
    let num1 = 10;
    let num2 = 3;
    let divi = num1 / num2;

    document.getElementById("output").innerHTML = divi;
    let statement = "let num1 = " + num1 + ";<br>let num2 = " + num2 + ";<br>let divi = num1 / num2";
    document.getElementById("orignal").innerHTML = statement;
}


//Calculate Some Numbers
document.getElementById("Calculate Some Numbers").onclick = function() {
    
    document.getElementById("output").innerHTML = ""
    var Calculate = 36 / 4 * 3 + 2 - 6 + (8 - 9);
    var statement = "var calculate = 36 / 4 * 3 + 2 - 6 + (8 - 9)"
    document.getElementById("orignal").innerHTML = statement;
    

    document.getElementById("output").innerHTML = Calculate;
    
}