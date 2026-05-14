let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;



    if(name === "" || email === "" || phone === "" || message === ""){

        alert("Please fill all fields");

        return;
    }



    if(!email.includes("@")){

        alert("Enter valid email");

        return;
    }



    if(phone.length < 10){

        alert("Phone number must be at least 10 digits");

        return;
    }



    alert("Form Submitted Successfully");

});