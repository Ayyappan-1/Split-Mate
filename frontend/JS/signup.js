
const signup=document.querySelector("#signup-form") 
const fname_error=document.querySelector("#fname-error")
const lname_error=document.querySelector("#lname-error")
const email_error=document.querySelector("#email-error")
const password_error=document.querySelector("#password-error")
const re_password_error=document.querySelector("#repassword-error")
const url="http://127.0.0.1:8000/signin"

const nameregex=/^[a-zA-Z ]{2,}$/
const emailregex=/^[a-zA-Z-_0-9\.]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/
const password1=/(?=.*[a-z])/
const password2=/(?=.*[A-Z])/
const password3=/(?=.*[^a-zA-Z0-9\s])/
const password4=/(?=.*[0-9])/

signup.addEventListener("submit", async function (e){
    e.preventDefault()
    const rawdata=new FormData(signup)
    const data= Object.fromEntries(rawdata.entries())
    let isvalid=true 

    if(data["first_name"].trim().length===0){ 
        fname_error.innerText="Enter the name"
        isvalid=false 
    } 
    else if(!nameregex.test(data["first_name"].trim())) { 
        fname_error.innerText="Name should not contain numbers"
        isvalid=false 
    }
    else{
        fname_error.innerText=""
    }


    if(!nameregex.test(data["last_name"].trim().length>0 && data["last_name"].trim())){
        lname_error.innerText="Name should not contain numbers"
        isvalid=false 
    }
    else{
        lname_error.innerText=""
    }



    if(data["email"].trim().length===0){ 
        email_error.innerText="Enter Email"
        isvalid=false 
    }
    else if(!emailregex.test(data["email"].trim())){ 
        email_error.innerText="Invalid Email"
        isvalid=false 
    }
    else{
        email_error.innerText=""
    }


    if(data["password"]!=data["repassword"]){ 
        re_password_error.innerText="Password doesn't match with retype password"
        isvalid=false 
    }
    else{
        re_password_error.innerText=""
    }


    if(!password1.test(data["password"])){
        password_error.innerText="Password should contain atleast 1 small letter"
        isvalid=false 
    }
    else if(!password2.test(data["password"])){
        password_error.innerText="Password should contain atleast 1 capital letter"
        isvalid=false 
    }
    else if(!password3.test(data["password"])){
        password_error.innerText="Password should contain atleast 1 symbol"
        isvalid=false 
    }
    else if(!password4.test(data["password"])){
        password_error.innerText="Password should contain atleast 1 number"
        isvalid=false 
    }
    else if(data["password"].trim().length<8){
        password_error.innerText="Password should contain atleast 8 characters"
        isvalid=false 

    }
    else{
        password_error.innerText=""
    }

    
    if(isvalid){
        const response=await fetch(url,{
            "method":"POST",
            "headers":{
                "Content-Type":"application/json"
            },
            "body":JSON.stringify(data)
        }) 
        if(response.ok){
            window.location.href = "../Pages/home.html";

        }

    }

})