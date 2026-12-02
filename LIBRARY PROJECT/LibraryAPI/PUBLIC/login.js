const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");


loginForm.addEventListener("submit", async (e)=>{

    e.preventDefault();


    const user = {

        email: document.getElementById("email").value,

        password: document.getElementById("password").value

    };


    const response = await fetch("/users/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(user)

    });


    const data = await response.json();


    console.log(data);


    if(response.ok){

        // Save JWT token
        localStorage.setItem(
            "token",
            data.token
        );


        message.innerHTML = "Login Successful";


    }else{

        message.innerHTML = data.message;

    }


});