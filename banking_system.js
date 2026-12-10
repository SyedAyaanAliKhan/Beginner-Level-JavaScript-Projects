var balance = 10000;

const readline = require('readline');             

const rl = readline.createInterface({             
    input: process.stdin,                        
    output: process.stdout                       
});  

function Deposit(dep_amnt) {
    dep_amnt = rl.question("Enter the amount you want to deposit: ", input => {
        let int_conv = Number(input);
        balance += int_conv;
        console.log(balance);
        Menu();
    })
    
}

function Withdraw(withdraw_amnt) {
    withdraw_amnt = rl.question("Enter the amount you want to withdraw: ", input => {
        let int_conversion = Number(input);
        balance -= int_conversion;
        console.log(balance);
        Menu();
    })
}

function Menu() {
    rl.question("Choose An Option, (1).Show Balance, (2).Deposit, (3).Withdraw, (4).Exit Menu: ", input => {
        const number = Number(input);

        switch(number) {
            case 1:
                console.log(balance);
                rl.close()
                break;
            
            case 2:
                Deposit();
                break;

            case 3:
                Withdraw();
                break;
            
            case 4:
                process.exit();
                rl.close();
                break;

            default:
                console.log("Invalid Choice");
                rl.close();
                break;
        }

    })
    
}

Menu()




