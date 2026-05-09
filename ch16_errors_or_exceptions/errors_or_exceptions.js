// compile time errors
// fun time errors

// IDE  Integrated Development Environment
// ie Visual Studio


try{
// let firstName = "Gaelle"
// console.log(firstName)
let dbError = new Error ("no database")
throw dbError

}
catch(error){
    // console.log("you have an error in your code. Please fix it.")
console.log(error.message)
} finally {
    console.log("This will run regardless of the error.");
}