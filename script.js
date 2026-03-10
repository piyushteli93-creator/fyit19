function showMessage()
{
alert("Welcome to Tej Essence Perfume Collection!");
}

function validateForm()
{

var name = document.getElementById("name").value;
var email = document.getElementById("email").value;
var phone = document.getElementById("phone").value;
var message = document.getElementById("message").value;

if(name=="" || email=="" || phone=="" || message=="")
{
alert("Please fill all fields");
return false;
}

if(isNaN(phone))
{
alert("Phone number must contain only numbers");
return false;
}

if(phone.length != 10)
{
alert("Please Enter Phone Number of 10 digits !! ");
return false;
}

alert("Form submitted successfully!");
return true;

}