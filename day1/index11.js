let balance = 5000;

function checkBalance(){
    console.log(`Current balance: ${balance}`)
}

function deposit(amount){
    if(amount>0){
        balance += amount;
        console.log(`${amount} desposited successfully.`);
        console.log(`New balance: ${balance}`);
    }else{
        console.log("Invalid deposit amount.")
    }
}

function withdraw(amount){
    if(amount<=0){
        console.log("Invalid withdrawl amount.");
    }else if(amount > balance){
        console.log("Insufficient balance.")
    }else{
        balance -= amount;
        console.log(`${amount} withdrawn sucessfully.`);
        console.log(`Remaning Balance : ${balance}`)
    }
}

checkBalance();
deposit(1000);
withdraw(2000);
checkBalance();