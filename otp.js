function name() {
   let num = ""
   for(let i =1; i<= 4; i++){
     let otp = Math.floor(Math.random()* 10)
     num +=otp
   }
return num

}
console.log(name())