const {Server} = require("socket.io")


let io

const initsocket = server=>{
    io = new Server(server,{
        cors:{
            origin:"*"
        }
    })

    io.on("connection",socket=>{
        console.log(`User connected:${socket.id}`)
        
        
        socket.on("joinRoom",roomId=>{
            socket.join(roomId)
            console.log(`${socket.id} joined room:${roomId}`)
        })

        socket.on("sendCanvas",data=>{
            socket.to(data.roomId).emit("receiveCanvas",data.canvasMemory)
        })

        socket.on("sendNotes",data=>{
            socket.to(data.roomId).emit("receiveNotes",data.stickyNotes)
        })

        socket.on("sendCode",data=>{
            socket.to(data.roomId).emit("receiveCode",data.code)
        })

        socket.on("disconnect",()=>{
            console.log("User disconnected")
        })
    })
    return io
}

const getIO = ()=>{
    if(!io){
        console.log("Socket.io has not been started")
    }
    return io
}

module.exports = {initsocket,getIO}