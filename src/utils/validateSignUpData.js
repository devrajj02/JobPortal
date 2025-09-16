const validator = require("validator");
const validateSignUpData = (req) => {
    const {name,email,password} = req.body;
    if(!name || !email || !password ){
        throw new Error("Enter Required Fields");        
    }
    const isEmailValid = validator.isEmail(email);
    if(!isEmailValid){
        throw new Error("Enter Valid Email Id");        
    }
    const isPasswordValid = validator.isStrongPassword(password);
    if(!isPasswordValid){
        throw new Error("Enter A Valid And Strong Password");        
    }


}
module.exports = {validateSignUpData}