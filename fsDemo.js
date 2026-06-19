// import fs from 'fs';
import fs from 'fs/promises';

// // readFile - 
// fs.readFile('./text.txt', 'utf8', (err, data) => {
//     if(err){
//         throw err;
//     }
//     console.log(data);
// });

// //  readFile - Sync
// const data = fs.readFileSync('./text.txt', 'utf8');
// console.log(data);

//  readFile - Promise
fs.readFile('./text.txt', 'utf8')
    .then((data) => console.log(data))
    .catch((err) => console.log(err));


//  readFile - async/await
 const readFile = async () => {
    try {
        const data = await fs.readFile('./text.txt', 'utf8');
        console.log(data)
    } catch (error) {
        console.log(error);
    }
 }


 const writeFile = async () => {
    try {
        await fs.writeFile('./text.txt', 'Hello I am writing to this File.');
        console.log('Writing to file...');
    } catch (error) {
        console.log(error);
    }
 }

 const appendFile = async () => {
    try {
        await fs.appendFile('./text.txt', '\nThis is appended text.');
        console.log('append to file...');
    } catch (error) {
        console.log(error);
    }
 }

 writeFile();
 appendFile();
 readFile();
