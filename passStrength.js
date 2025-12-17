 let pass=document.getElementById("pass")
    let msg=document.getElementById("msg")

    pass.addEventListener("input",()=>{
        let length=pass.value.length;
        if(length<5){
            msg.textContent="weak password";
            msg.style.color="red"
        }
        else if(length<8){
            msg.textContent="meadium password"
            msg.style.color="orange"
        }
        else{
            msg.textContent="strong password";
            msg.style.color="green"
        }
    })
