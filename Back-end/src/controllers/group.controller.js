import Group from "../models/Group.js"

const getAllGroups = async (req , res ) =>{
    try {
        const groups = await Group.find();
        res.status(200).json({groups});
    }catch(error){
        res.status(500).json({message : "Internal Server Error !!"});
        console.log(error)
    }
}
const getGroup = async (req , res ) =>{
    try {
        const {id} = req.params;
        const groups = await Group.findById(id);
        res.status(200).json({groups});
    }catch(error){
        res.status(500).json({message : "Internal Server Error !!"});
        console.log(error)
    }
}

const addGroup = async (req , res) =>{
    const {
        groupName ,printName , primaryGroup , saleDiscount , saleDiscountApplyAll , purchaseDiscount ,hsnCode , hsnApplyAll , loyaltyPoint , loyaltyApplyAll , textCategory1 , textCategory1ApplyAll , codeg1Limit , taxCategory2, appliedTaxDate , alertNegativeQty , restrictNegativeQty
    } = req.body;
    if(!groupName){
        return res.status(400).json({message : "Group Name is required"});
    }
    try {
        const existingGroup = await Group.findOne({groupName : groupName});
        if(existingGroup){
            return res.status(400).json({message : "Group Name already exists"});
        }
        const newGroup =await new Group({
             groupName ,printName , primaryGroup , saleDiscount , saleDiscountApplyAll , purchaseDiscount ,hsnCode , hsnApplyAll , loyaltyPoint , loyaltyApplyAll , textCategory1 , textCategory1ApplyAll , codeg1Limit , taxCategory2, appliedTaxDate , alertNegativeQty , restrictNegativeQty
        })

        await newGroup.save();
        res.status(201).json({message : "Group added successfully" , group : newGroup});

    }catch(error){
        res.status(500).json({mesasge : "Internal Server Error !!"});
        console.log(error)
    }
}

const updateGroup = async (req , res) =>{
    const {id} = req.params;
    console.log("Updating group with id:", id);
    const {
        groupName ,printName , primaryGroup , saleDiscount , saleDiscountApplyAll , purchaseDiscount ,hsnCode , hsnApplyAll , loyaltyPoint , loyaltyApplyAll , textCategory1 , textCategory1ApplyAll , codeg1Limit , taxCategory2, appliedTaxDate , alertNegativeQty , restrictNegativeQty
    } = req.body;   
    if(!groupName){
        return res.status(400).json({message : "Group Name is required"});
    }
    try {
        const existingGroup = await Group.findOne({_id : {$ne : id} , groupName : groupName});
        if(existingGroup){
            return res.status(400).json({message : "Group Name already exists"});
        }
        const updatedGroup = await Group.findByIdAndUpdate(id , {
             groupName ,printName , primaryGroup , saleDiscount , saleDiscountApplyAll , purchaseDiscount ,hsnCode , hsnApplyAll , loyaltyPoint , loyaltyApplyAll , textCategory1 , textCategory1ApplyAll , codeg1Limit , taxCategory2, appliedTaxDate , alertNegativeQty , restrictNegativeQty
        } , {new : true});
        res.status(200).json({message : "Group updated successfully" , group : updatedGroup});

    }catch(error){
        res.status(500).json({mesasge : "Internal Server Error !!"});
        console.log(error)
    }
}

const deleteGroup = async (req , res) =>{
    const {id} = req.params;
    try{
        const response = await Group.findOneAndDelete({id : id});
        res.status(200).json({message : "Group deleted Successfully"})

    }catch(error){
        res.status(500).json({message : "Internal Server Error !!"})
        console.log(error)
    }
}


export {getAllGroups ,getGroup, addGroup , updateGroup , deleteGroup}