document.getElementById("registrationForm").addEventListener("submit",function(event){
    event.preventDefault();
    let name= document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmpassword").value;
    let phone = document.getElementById("phone").value.trim();

    document.querySelectorAll(".error").forEach(function(error){
        error.innerHTML = "";
    });
    document.getElementById("successMessage").innerHTML = "";
    let isValid = true;
    if(name===""){
        document.getElementById("nameError").innerHTML = "Please enter your name";
        isValid = false;
    } 
    let emailPattern = /^[A-Za-z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!emailPattern.test(email)){
        document.getElementById("emailError").innerHTML = "Please enter a valid mail id.";
        isValid = false;
    }
    if(password.length < 6){
        document.getElementById("passwordError").innerHTML = "Password must contain atleast 6 characters.";
        isValid = false;
    }
    if(confirmPassword !== password){
        document.getElementById("confirmpasswordError").innerHTML = "Password doesn't match.";
        isValid = false;
    }
    let phonePattern = /^[0-9]{10}$/;
    if(!phonePattern.test(phone)){
        document.getElementById("phoneError").innerHTML = "Please enter valid 10-digit number.";
        isValid = false;
    }
    if(isValid){
        document.getElementById("successMessage").innerHTML = "Registration Successful !";
        document.getElementById("registrationForm").reset();
        }
});