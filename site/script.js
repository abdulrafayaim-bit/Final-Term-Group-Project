// Run this code when the form is submitted
var form = document.getElementById("inquiryForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  // 1. Get values from the form
  var name = document.getElementById("fullName").value.trim();
  var email = document.getElementById("email").value.trim();
  var mobile = document.getElementById("mobile").value.trim();
  var program = document.getElementById("program").value;
  var message = document.getElementById("message").value.trim();

  // 2. Clear old messages
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("mobileError").innerHTML = "";
  document.getElementById("programError").innerHTML = "";
  document.getElementById("messageError").innerHTML = "";
  document.getElementById("successMessage").innerHTML = "";

  var isValid = true;   // true means no mistake found yet

  // 3. Check Full Name (required)
  if (name === "") {
    document.getElementById("nameError").innerHTML = "Please enter your full name.";
    isValid = false;
  }

  // 4. Check Email (required + valid)
  if (email === "") {
    document.getElementById("emailError").innerHTML = "Please enter your email.";
    isValid = false;
  } else if (email.indexOf("@") < 1 || email.indexOf(".") < email.indexOf("@") + 2 || email.endsWith(".")) {
    
    document.getElementById("emailError").innerHTML = "Please enter a valid email (example: abc@gmail.com).";
    isValid = false;
  }

  
  if (mobile === "") {
    document.getElementById("mobileError").innerHTML = "Please enter your mobile number.";
    isValid = false;
  } else if (isNaN(mobile) || mobile.length !== 11 || mobile.charAt(0) !== "0") {
    document.getElementById("mobileError").innerHTML = "Mobile number must be 11 digits and start with 0 (example: 03001234567).";
    isValid = false;
  }

  
  if (program === "") {
    document.getElementById("programError").innerHTML = "Please select a program.";
    isValid = false;
  }

  
  if (message === "") {
    document.getElementById("messageError").innerHTML = "Please write your inquiry.";
    isValid = false;
  }


  if (isValid === true) {
    document.getElementById("successMessage").innerHTML =
      "Thank you, " + name + "! Your inquiry has been submitted successfully.";
    form.reset();
  }
});
