var form = document.getElementById("userForm");

var nameField = document.getElementById("name");
var emailField = document.getElementById("email");
var passwordField = document.getElementById("password");
var confirmPasswordField = document.getElementById("confirmPassword");
var addressField = document.getElementById("address");
var contactField = document.getElementById("contact");


// Toast function
function showToast(msg){
    Toastify({
        text: msg,
        duration: 2000,
        gravity: "top",
        position: "right",
        style: {
            background: "#007bff"
        }
    }).showToast();
}


nameField.addEventListener("input", function(){
    console.log("Name:", nameField.value);
});

emailField.addEventListener("input", function(){
    console.log("Email:", emailField.value);
});

passwordField.addEventListener("input", function(){
    console.log("Password:", passwordField.value);
});

confirmPasswordField.addEventListener("input", function(){
    console.log("Confirm Password:", confirmPasswordField.value);
});

addressField.addEventListener("input", function(){
    console.log("Address:", addressField.value);
});

contactField.addEventListener("input", function(){
    console.log("Contact:", contactField.value);
});


// PASSWORD TOGGLE (easy way)
function togglePassword(id, icon){

    var input = document.getElementById(id);

    if(input.type === "password"){
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}



form.addEventListener("submit", function(e){

    e.preventDefault();

    if(passwordField.value !== confirmPasswordField.value){
        showToast("Passwords do not match");
        return;
    }

    // FINAL OUTPUT
    console.log("===== FINAL DATA =====");
    console.log("Name:", nameField.value);
    console.log("Email:", emailField.value);
    console.log("Password:", passwordField.value);
    console.log("Confirm Password:", confirmPasswordField.value);
    console.log("Address:", addressField.value);
    console.log("Contact:", contactField.value);

    showToast("Form Submitted Successfully!");

    form.reset();
});