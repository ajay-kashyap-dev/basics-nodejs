console.log(process.argv);
console.log(process.argv[0])


console.log(process.env.LOGNAME);

console.log(process.pid);

console.log(process.cwd());

console.log(process.title);

console.log(process.memoryUsage());
console.log(process.uptime());

process.on('exit', (code) => {
  console.log(`Code is about to exit: ${code}`);
});

process.exit(0);

console.log('Hello, test');