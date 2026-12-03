function generateOtp() {
   let num = ""
   for(let i =1; i<= 4; i++){
     let otp = Math.floor(Math.random()* 10)
     num +=otp
   }
return num

}
console.log(generateOtp())

function addTenNumbers(a,b,c, ...rest) {
    let sum = a+b+c
    for(let num of rest){
        sum+=num
    }
    return sum
}
console.log(addTenNumbers(1,2,3,4,5,6,7,8,9,10))