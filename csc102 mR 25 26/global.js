  //global variables go above the functions and can be used in all functions in this file
  var count = 0;

  var trueOrFalse = false;
 

function plusOne()
{
  
    count++; // count = count + 1

    document.getElementById("counter").innerHTML = "Count = " + count;

}
function plusTwo()
{
    count = count + 2;
   // count +=2;  // these 2 lines do the same thing!
    document.getElementById("counter").innerHTML = "Count after 2+ " + count;
}
function boolOff()
{
    trueOrFalse = false;
}
function boolOn()
{
    trueOrFalse = true;
}

function boolStatus()
{
    document.getElementById("bool").innerHTML = "Current Boolean value is "+trueOrFalse;
}