// functions

// JS da funnksiyalar function kalit so'zi bilan e'lon qilinadi
// Funksiyalar parametr qabul qilishi mumkin
// parametr - kiruvchi ma'lumot
// return - funksiya qaytarishi kerak bo'lgan yakuniy natija
// argument - parametrga berilgan qiymat

//Funksiya e'lon qilish

function nameOfFN(a){
    return a * 2

}

// funksiya chaqirish
console.log(nameOfFN(10))

function nameLenght(name){
    return name.lenght
}

console.log(namelenght("Minura"))
console.log(namelenght("Aziza"))
console.log(namelenght("Xonzoda"))

let arr = [1, 2, "3", '4', 5];

function sumMix(x){
    let result = 0 
    for (el of x){
        result = result + Number(el)
    }
    return result
}

console.log(sumMix(arr));

