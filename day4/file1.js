import fs from 'fs/promises'

//inside async function



let myFileRead = async () =>{
    console.log(`read file ....`);
    try{
        let data = await fs.readFile('name.txt', 'utf8');
        console.log(data);
    }catch(error){
        console.log(`some error occured ${error}`)
    }
}

myFileRead();