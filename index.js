
let number= 5;
if (number > 0 && number % 2 === 0) {
    console.log("dodatnia i parzysta");
}
else if (number > 0 && number % 2 !== 0) {
    console.log("dodatnia i nieparzysta");
}else if (number < 0 && number % 2 === 0) {
    console.log("ujemna i parzysta");
}else if (number < 0 && number % 2 !== 0) {
    console.log("ujemna i nieparzysta");
}  else if (number === 0) {
    console.log("zero");
}
