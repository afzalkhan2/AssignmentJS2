// CH 9-11 Q No-01

// var cityName=prompt("Please Enter your City Name: ")

// if(cityName=="Karachi" || cityName=="karachi" || cityName=="KARACHI"){

//     document.write("Welcome to city of lights !")
// }else{

//     document.write("Your city Name is "+cityName)
// }


// CH 9-11 Q No-02

// var gender=prompt("Enter your Gender : Male or Female")
// if(gender=="Male"||gender=="male"){

//     document.write("Good Morning Sir")
// }else if(gender=="Female"|| gender=="female"){

//     document.write("Good Morning Ma'am.")
// }else{

//     document.write("You entered invalid value")
// }

// CH 9-11 Q No-03

// var inputColor=prompt("Enter color of traffic signal : Red, Yellow or Green")

// if(inputColor=="Red"||inputColor=="RED"||inputColor=="red"){

//     document.write("Must Stop !")

// } else if(inputColor=="Yellow"||inputColor=="YELLOW"||inputColor=="yellow"){

//     document.write("Ready to Move !")

// }else if(inputColor=="Green"||inputColor=="GREEN"||inputColor=="green"){

//     document.write("Ready to Now !")
// }else{

//     document.write("You entered invalid value")
// }

// CH 9-11 Q No-04

// var petrolCount=+prompt("Please Enter remaining petrol in car:")
// if(petrolCount<0){

//     document.write("Invalid value")


// }else if(petrolCount<0.25){

//     document.write("Please refill the fuel in your car")
// }else{

//     document.write("Petrol is enough !")
// }

// CH 9-11 Q No-05 part-a

//  var a = 4; 
//  if (++a === 5){ 
    
//     alert("Given condition for variable a is true"); 

// } 

// alert box is displayed above condition returns true.

// CH 9-11 Q No-05 part-b

//  var b = 82; 
//  if (b++ === 83){ 

//     alert("given condition for variable b is true"); 
// } 

// alert box is not displayed above condition returns false

// CH 9-11 Q No-05 part-c

//  var c = 12; 
 
//  if (c++ === 13){ 
    
//     alert("condition 1 is true"); 

// } 

// if (c === 13){ 

//     alert("condition 2 is true"); 

// } 

// if (++c < 14){ 
    
//     alert("condition 3 is true");

//  } 
 
//  if(c === 14){ 

//     alert("condition 4 is true"); 
// } 

// alert box of condition 2 & 4 is displayed and alert box of condition 1 & 3 is not displayed.

// CH 9-11 Q No-05 part-d

//  var materialCost = 20000; 
//  var laborCost = 2000; 
//  var totalCost = materialCost + laborCost; 
//  if (totalCost === laborCost + materialCost){ 
    
//     alert("The cost equals");
//  } 

//  alert box is displyed because of condition is true.

// CH 9-11 Q No-05 part-e

// if (true){ 
    
// alert("True"); 
// } 

// if (false){ 
    
// alert("False");

// } 

//  True: alert box is displyed because of condition is true.

// CH 9-11 Q No-05 part-f

//  if("car" < "cat"){

//     alert("car is smaller than cat");
//  } 

//  alert box is displyed because of condition is true.

// CH 9-11 Q No-06

// var obtainMarks=+prompt("Please Enter your obtain Marks:")
// var totalMarks=+prompt("Please Enter Total Marks: ")
// var percentage

// if(!obtainMarks || isNaN(obtainMarks) || obtainMarks<0){

//     document.write("Enter valid obtain Numbers")
// }

// if(!totalMarks || isNaN(totalMarks) || totalMarks<0){

//     document.write("Enter valid Total Numbers")
// }

// percentage=parseInt((obtainMarks*100)/totalMarks)

// if(percentage>=80){

//     document.write("<h1> Marksheet </h1>")
//     document.write("<h6> Total Marks : "+totalMarks+"</h6>")
//     document.write("<h6> Obtain Marks: "+obtainMarks+"</h6>")
//     document.write("<h6> Percentage : "+percentage+" % </h6>")
//     document.write("<h6> Grade : A1 </h6>")
//     document.write("<h6> Remarks: Excellent </h6>")

// }else if(percentage>=70){

//     document.write("<h1> Marksheet </h1>")
//     document.write("<h6> Total Marks : "+totalMarks+"</h6>")
//     document.write("<h6> Obtain Marks: "+obtainMarks+"</h6>")
//     document.write("<h6> Percentage : "+percentage+" % </h6>")
//     document.write("<h6> Grade : A </h6>")
//     document.write("<h6> Remarks: Good </h6>")

// }else if(percentage>=60){

//     document.write("<h1> Marksheet </h1>")
//     document.write("<h6> Total Marks : "+totalMarks+"</h6>")
//     document.write("<h6> Obtain Marks: "+obtainMarks+"</h6>")
//     document.write("<h6> Percentage : "+percentage+" % </h6>")
//     document.write("<h6> Grade : B </h6>")
//     document.write("<h6> Remarks: You need to improve </h6>")
// }else {

//     document.write("<h1> Marksheet </h1>")
//     document.write("<h6> Total Marks : "+totalMarks+"</h6>")
//     document.write("<h6> Obtain Marks: "+obtainMarks+"</h6>")
//     document.write("<h6> Percentage : "+percentage+" % </h6>")
//     document.write("<h6> Grade : Fail </h6>")
//     document.write("<h6> Remarks: Sorry </h6>")
// }

// CH 9-11 Q No-07

// var secretNum=4

// var guessNum=+prompt("Please guess the Number between 1 to 10 :")

// if(guessNum<=0 || guessNum>10){

//     document.write("Invalid Number")

// }else if(guessNum==secretNum){

//  document.write("Bingo ! Correct Number")

// }else if(guessNum+1==secretNum){

//      document.write("Close enough to the correct answer.")
// }else if(guessNum-1==secretNum){

//      document.write("Close enough to the correct answer.")
// }else{

//      document.write("Incorrect ! Guess Again")
// }

// CH 9-11 Q No-08

// var num=+prompt("Please Enter Number to check it divisible by 3 or not :")

// if(!num||num<0){

//     document.write("Invalid Number !")

// }else if(num%3==0){

// document.write(num+" divisible by 3 ")

// }else {

//     document.write(num+" not divisible by 3 ")

// }

// CH 9-11 Q No-09

// var num=+prompt("Please Enter Number to check Even or odd :")

// if(!num||num<0){

//     document.write("Invalid Number !")

// }else if(num%2==0){

// document.write(num+" is even Number ")

// }else {

//     document.write(num+" is odd Number ")

// }

// CH 9-11 Q No-10

// var Temp=+prompt("Please Enter Temperature :")

// if(!Temp||isNaN(Temp)){

//     document.write("Invalid Number !")

// }else if(Temp>=40){

// document.write("It is too hot outside.")

// }else if(Temp>=30){

//     document.write("The Weather today is Normal.")

// }else if(Temp>=20){

//     document.write("Today's Weather is cool.")

// }else if(Temp>=10){

//     document.write("OMG! Today's weather is so Cool.")

// }else if(Temp<10){

//     document.write("OMG! Cold.")
// }

// CH 9-11 Q No-11

// var operand1=+prompt("Please Enter Number 1 :")
// var operand2=+prompt("Please Enter Number 2 :")

// var operator=prompt("Enter Operation: +, -, *, /, %")
// var res

// if(!operand1||isNaN(operand1)||!operand2||isNaN(operand2)){

//     document.write("Invalid Number !")

// }else if(operator=="+"||operator=="-"||operator=="*"||operator=="/"||operator=="%"){

//     if(operator=="+"){

//     res=parseInt(operand1+operand2)
//     document.write("Sum of "+operand1+" + "+operand2+" is :"+res)


// }else if(operator=="-"){

//     res=parseInt(operand1-operand2)
//     document.write("Substraction of "+operand1+" - "+operand2+" is :"+res)


// }else if(operator=="*"){

//     res=parseInt(operand1*operand2)
//     document.write("Multiplication of "+operand1+" * "+operand2+" is :"+res)


// }else if(operator=="/"){

//     res=parseInt(operand1/operand2)
//     document.write("Sum of "+operand1+" / "+operand2+" is :"+res)


// }else if(operator=="%"){

//     res=parseInt(operand1%operand2)
//     document.write("Sum of "+operand1+" % "+operand2+" is :"+res)


// }

// }else {

//     document.write("Operator is invalid ")
// }

// CH 12-13 Q No-01

// var inputCharacter=prompt("Enter Character Number, Uppercase or Lowercase:")

// var asciiCode=inputCharacter.charCodeAt(0);

// if(asciiCode>=48 && asciiCode<=57){

//     document.write("The given character is number. ")

    
// }else if(asciiCode>=65 && asciiCode<=90){

//     document.write("The given character is Uppercase letter. ")

// }else if(asciiCode>=97 && asciiCode<=122){

//     document.write("The given character is Lowercase letter. ")

// }else{

//     document.write("The given character is a special character or other symbol ")
// }

// CH 12-13 Q No-02

// var a=parseInt(prompt("Enter first Integer number"))
// var b=parseInt(prompt("Enter Second Integer number"))

// if(!a || !b || isNaN(a)||isNaN(b)){

//     document.write("Please Enter valid Number :")

// }else if(a>b){

//     document.write(a+" is greater than "+b)

// }else if(a<b){

//     document.write(a+" is less than "+b)

// }else {


//     document.write(a+" is equal to "+b)
// }

// CH 12-13 Q No-03

// var inputNumber=parseInt(prompt("Please enter number to check negative positive or zero"))

// if(isNaN(inputNumber)){


//     document.write("Please Enter valid Number")

// }else if(inputNumber<0){

//     document.write(inputNumber+" is a negative number.")

// }else if(inputNumber>0){

//     document.write(inputNumber+" is a positive number.")

// }else{

//     document.write(inputNumber+" is a zero.")
// }

// CH 12-13 Q No-04

// var vowel=prompt("Please Enter character: ")

// if(!vowel){

//     document.write("Enter valid character")

// }else if(vowel=="a" ||vowel=="e"||vowel=="i"||vowel=="o"||vowel=="u"||vowel=="A"||vowel=="E"||vowel=="I"||vowel=="O"||vowel=="U"){

//     document.write("True: The character is vowel ")

// }else{

//     document.write("False: The character is not vowel ")

// }

// CH 12-13 Q No-05

// var password="Pakistan@12"

// var inputPassword=prompt("Please Enter password :")

// if(!inputPassword){

//     document.write("Please enter your password")
// }else if(password==inputPassword){

//     document.write("Correct! The password you entered matches the original password")
// }else {


//     document.write("Incorrect password")
// }

// CH 12-13 Q No-06

// var greeting; 

// var hour = 13; 

// if (hour < 18) { 
    
//     greeting = "Good day"; 
//     document.write(greeting);
    
// }else {
    
//     greeting = "Good evening";
//     document.write(greeting);

// } 

// CH 12-13 Q No-07

var timeCount=+prompt("Please Enter Time in 24 hour format: ")

if(!timeCount || isNaN(timeCount)){

    document.write("Enter only number ")

}else if(timeCount<0 || timeCount>2400){

    document.write("Enter valid time")

}else if(timeCount>=0 && timeCount<1200){

    document.write("Good Morning")

}else if(timeCount>=1200 && timeCount<1700){

    document.write("Good Afternoon")

}else if(timeCount>=1700 && timeCount<2100){

    document.write("Good Evening")

}else if(timeCount>=2100 && timeCount<2359){

    document.write("Good Night")
}