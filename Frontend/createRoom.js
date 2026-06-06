const backend = "http://localhost:3000"


function handleformsubmit(event){
    event.preventDefault()

    const roomDetails = {
        roomId: document.getElementById("roomId").value,
        password: document.getElementById("password").value,
        language: document.getElementById("language").value
    }

    axios.post(`${backend}/room/createRoom`, roomDetails)
    .then(res=>{
        console.log(res)
        localStorage.setItem("roomToken", res.data.roomToken)
        window.location.href = "./room.html"
    }).catch(err=>{
        console.log(err)
        alert("Something went wrong")
    })
}
