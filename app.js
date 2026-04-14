//PATH MODULUE
const path = require('path')
var pathobj = path.parse(__filename)
console.log(pathobj)

//OS MODULE
const os = require('os')
var totalMom = os.totalmem()
var freeMom = os.freemem()
console.log(`${totalMom},
${freeMom}`)

//FS MODULE
const fs = require('fs')
//const files = fs.readdirSync('./')
//console.log(files)
//fs.readdir('./', function(err, files){
    //if (err) console.log('Error', err)
    //else console.log('Result', files)
    
//})

// FUNCTION
function sayHello (name){
    console.log('Hello ' + name)
}
sayHello('Haki')

//EVENTS
const Logger = require('./logger')
//IMPORT
var logger = new Logger

// listener - a function that is called when event is raised
logger.on('messagelogged', (arg) => {
    console.log('Listener Called', arg)
})//or emitter.addListener


logger.log('message')

//HTTP
const http = require('http')
const { json } = require('stream/consumers')
const server = http.createServer((req, res) => {
    if (req.url === '/'){
        res.write('hello haki')
        res.end()
    }
    
    if (req.url === '/numbers'){
        res.write(JSON.stringify([1, 2, 3]))
        res.end()
    }

})// like an eventemitter
server.on('connection', (socket) => {
       console.log('New connection...')
})
server.listen(3000)

console.log('Listening on port 3000...')