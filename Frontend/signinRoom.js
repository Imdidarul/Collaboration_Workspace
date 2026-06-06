const backend = "http://localhost:3000"

async function handleformsubmit(event){
    event.preventDefault()

    const roomDetails = {
        roomId: document.getElementById("roomId").value,
        password: document.getElementById("password").value
    }

    await axios.post(`${backend}/room/verifyRoom`,roomDetails)
    .then(res=>{
        console.log(res)
        alert("Joined room")
        console.log(res)
        localStorage.setItem("roomToken",res.data.roomToken)
        window.location.href = "./room.html"
    }).catch(err=>{
        console.log(err)
        alert("Something went wrong")
    })
}