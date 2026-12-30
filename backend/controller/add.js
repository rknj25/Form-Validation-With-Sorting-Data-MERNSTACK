import user from '../model/user.js';

export const addUser = async (req, res) => {
    try {
        const { name, email, employeeID, joiningDate } = req.body;

        await user.create({
            name,
            email,
            employeeID,
            joiningDate
        });

        return res.status(201).json({
            message: "User Added successfully"
        });
    }
    catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "Error in Adding user",
            error: error.message
        });
    }
};

export const getUser=async(req,res)=>{
    try{
        const uData=await user.find();
        return res.json(uData)
    }
    catch(error){
        return res.json({message:"Error in user Data Fetchin"})
    }
}