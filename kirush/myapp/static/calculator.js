function press(key) 
{
  document.getElementById("display").value += key;
}

function clearDisplay()
{
  document.getElementById("display").value = "";
}

function calculate() 
{
    var x=document.getElementById("display").value;
    var result=eval(x);
  document.getElementById("display").value=result;
}