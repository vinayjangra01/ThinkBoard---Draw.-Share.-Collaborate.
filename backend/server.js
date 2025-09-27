import express from 'express'
import http from 'http'
import {Server} from 'socket.io'
import dotenv from 'dotenv'

dotenv.config();


const app = express()

const server = http.createServer(app)
const io = new Server(server);

//routes
app.get("/", (req, res) => {
    res.send("realtime whiteobard sharing application")
})

// io.on('connection', ...) is triggered whenever a new client (browser tab, app, etc.) connects to your server using Socket.IO.
// Inside this callback, you get a socket object that represents that specific client’s connection.
io.on('connection', (socket) => {
  console.log('a user connected');
});

const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
    console.log(`Server is running on port : ${PORT}.`)
})