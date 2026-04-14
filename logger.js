const EventEmitter = require('events')

var url = "http://mylogger.io/log";

class Logger extends EventEmitter{
  log(message){
      console.log(message)

      //raise an event
      this.emit('messagelogged',{id: 1, url: 'url'})// making a noise - signaling
    }
}

module.exports = Logger;