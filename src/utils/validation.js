import validator from 'validator'



export const validateSignupData = (req)=>{


    const {firstName,lastName,email, password} = req.body

    if(!firstName || !lastName){
        throw new Error('Name is not valid')
    }else if(!validator.isStrongPassword(password)){
        throw new Error('Password is not valid')

    }else if(!validator.isEmail(email)){
        throw new Error('Email is not valid')

    }


}

export const validateEditProfileData = (req)=>{

const allowedFields = [
'firstName',
'lastName',
'age',
'gender',
'about',
'skills',
'photoUrl'
];


return Object.keys(req.body)
.every(field => allowedFields.includes(field));

}