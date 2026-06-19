import { EventEmitter } from 'events';

const myEmitter = new EventEmitter();

function greetHandler(name){
    console.log("Hey " + name);
}

function goodByeHandler(name){
    console.log("Goodbye " + name);
}

myEmitter.on('greet', greetHandler);
myEmitter.on('goodbye', goodByeHandler);

myEmitter.emit('greet', 'Kammu');
myEmitter.emit('goodbye', 'Ajay Kashyap');

// Error handler
myEmitter.on('error', (err) => {
    console.log('An error Occured: ', err);
});

myEmitter.emit('error', new Error('Something went wrong!'));