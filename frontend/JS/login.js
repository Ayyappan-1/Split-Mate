const login=document.querySelector("#login-form");
const button=document.querySelector("#submit-button");
const email_error =document.querySelector("#email-error")
const password_error=document.querySelector("#password-error")
const url="http://127.0.0.1:8000/login"

const email_regex=/^[a-zA-Z0-9-_\.]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/

login.addEventListener("submit", async function (e) {
    const rawdata=new FormData(login);
    const data=Object.fromEntries(rawdata.entries());
    let isvalid=true ;
    e.preventDefault()
    

    if(!email_regex.test(data["email"].trim())){
        email_error.innerText="Invalid Mail";
        isvalid=false;
    }
    else{
        email_error.innerHTML=""
    }

    if(data["password"].trim()==""){
        password_error.innerText="Password should not be empty"
        isvalid=false
    }
    else{
        password_error.innerText=""
    }

    if(isvalid){
        const response=await fetch(url, {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        })
        const reply=await response.json()
        console.log(reply)

    }
})

