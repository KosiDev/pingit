// const { default: axios } = require("axios")

const yearTag = document.querySelector(".year")

yearTag.innerText = new Date().getFullYear()


const watchBtn = document.querySelector(".watch")
const formContainer = document.querySelector(".add-link")

watchBtn.onclick = () => {
    formContainer.style.display = "block"
    // const main = document.querySelector
    document.body.classList.add("dark") 
    
    
}

const body = document.body;


document.querySelector(".cancel").onclick = function(){
    this.parentNode.parentElement.style.display = "none"
    body.classList.remove("dark")
}


function verifyUserName(username){
    const regex = /^[a-zA-Z][a-zA-Z/d]{2,}$/

    return regex.test(username)
}

function verifyEmail(email){
    const regex = /^[a-zA-Z](?!.*\.\.)(?!.*\+\+)(?!.*\+\.)[a-zA-Z\d\.\+]*[a-zA-Z\d]@(gmail|outlook|yahoo)\.com$/

    return regex.test(email)
}

async function verifyUrl(url){
    let flag = false
    try{
        const data = await axios.get(url)
        // const res = await data.json()
        console.log(data.status)
        console.log(data.statusText)
        flag = true
        return data.status
        
    }catch(err){
        console.log(err.message)
        return err
    }

}


const errMsgFlag = document.createElement("p")

function showError(msg){
    errMsgFlag.className = "error"
    errMsgFlag.innerHTML = `<span>${msg}</span><button class="close">x</button>`
    document.querySelector(".add-link").append(errMsgFlag)
}

// ("close")

console.log(axios)
document.querySelector("form").onsubmit= async(e) => {
    e.preventDefault();

    console.log(e)

    const username = document.querySelector("#username").value
    const email = document.querySelector("#email").value
    const url = document.querySelector("#url").value


    if(!verifyUserName(username)){
        showError(`Please enter a valid username`)
        return
    }

    if(!verifyEmail(email)){
        showError(`pLease enter a  valid email`)
        return
    }
    // console.log("verify url", verifyUrl(url))
    if((await verifyUrl(url)) != 200){
        showError(`please enter a valid url`)
        return
    }

    try{
        const data = await fetch('/api/users',{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            credentials: "include",
            body: JSON.stringify({username, email, url})
        })
        const res = await data.json()

        if(!res.success){
            showError(res.msg)
            return
        }

        console.log(`Url is currently watched. 😁`)
        console.log(res.msg)
        return 
    }catch(err){
        showError(err)
        throw new Error(err)
    }

}
// body.onclick = function(){
//     if(body.classList.contains("dark")){
        
//     }
// }
// if(body.classList.contains("dark")){
// }