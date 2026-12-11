
const signup=document.querySelector("#signup-form") 
const nameregex=/^[a-zA-Z {2,}]+$/
const emailregex=/^[a-zA-Z-_\.]+@[a-zA-Z]+\.[a-zA-Z]+$/

signup.addEventListener("submit", function (e){
    e.preventDefault()
    const rawdata=new FormData(signup)
    const data= Object.fromEntries(rawdata.entries())
    if(data["first-name"].trim().length===0 | (data["last-name"].trim()).length===0){
        console.log("Fill the name")
    } 
    else if(!nameregex.test(data["first-name"].trim()) | !nameregex.test(data["last-name"].trim())) {
        console.log("Enter a valid name")
    }


    if(data["email"].trim.length===0){
        console.log("Email is Missing")
    }
    else if(!emailregex.test(data["email"].trim())){
        console.log("! Enter Valid email id")
    }

    if(data["password"]!=data["repassword"]){
        console.log("Mismatched password")
    }

})