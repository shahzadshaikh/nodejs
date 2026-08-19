import fs from 'fs/promises';


let myWriteFile = async ()=>{
    try{
        await fs.writeFile('account.txt','bank balance 10000000000');
        console.log('file created succesfully')
    }catch(error){
        console.log('some error');
    }
}

myWriteFile();