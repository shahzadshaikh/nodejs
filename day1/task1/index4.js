let urdu_mks = 85;
let math_mks = 90;
let sci1_mks = 67;
let sci2_mks = 70;

let total_mks = urdu_mks + math_mks + sci1_mks + sci2_mks;

console.log(total_mks);

let perc = (total_mks/5);

console.log(perc);

if(perc >= 50 && perc <= 60){
    console.log("C grade");
}else if(perc >= 60 && perc <= 70){
    console.log("B grade");
}else{
    console.log("A grade");
}
