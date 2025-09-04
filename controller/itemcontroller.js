const Item =require("../models/item");
const LOGGER = require('../logger/logger.util')
const date = new Date();// Creating instance for timestamping
const { ObjectId } = require("mongodb");// Importing ObjectID from MongoDB



const addItem  =  async(req,res)=>{

    try{
        console.log("req.body",req.body);
        
        let itemCode;
        let prefix;
        if (req.body.itemType === "veg"){
            prefix = "veg";
        } 
        else if (req.body.itemType === "grocery"){
            prefix = "gro";
        }
        else if (req.body.itemType === "bakery"){
            prefix = "bak";
        }
        else if (req.body.itemType === "other"){
            prefix = "oth";
        }
        else{
            res.status(400).send({message:"Invalid item type"});
            return;
        }
        // Generate unique itemCode
        let isUnique = false;
        while (!isUnique) {
            itemCode = prefix + Math.floor(1000 + Math.random() * 9000);
            const existing = await Item.findOne({ itemCode });
            if (!existing) {
                isUnique = true;
            }
        }
        console.log("itemCode",itemCode);
        
        const itemPayload = {
            itemName:req.body.itemName,
            type:req.body.itemType,
            count:req.body.quantityType || "kg",
            itemCode:itemCode,
            wholeSaleRate:req.body.wholeSaleRate,
            retailRate:req.body.retailRate,
            version:0,
            createDate:date.toISOString(),
            updateDate:date.toISOString()
        }
        const iPayload = new Item(itemPayload);
        await iPayload.save()
        res.status(200).send({ message: "success" }); // Send error response to the client
    

    }catch(error){
        console.log("error In Add Item", error);
                
    }
}
    const updateItem = async(req,res)=>{

        try{
            const id = req.params.id;
            const query = { _id: new ObjectId(id) } //Query to find Item by ID
            const itemRecord =  await Item.findOne(query);
            itemRecord.itemName = req.body.itemName
            itemRecord.type = req.body.type
            itemRecord.wholeSaleRate =req.body.wholeSaleRate
            itemRecord.retailRate = req.body.retailRate
            itemRecord.version = itemRecord.version+1
            itemRecord.updateDate = date.toISOString()
            await itemRecord.save();
            res.status(200).send({ message: "success" }); // Send error response to the client

        }catch(error){
            console.log("error in uoadate Item", error);
            
        }

    }

    const viewItem = async(req,res)=>{
        try{
        const id = req.params.id;
        const query = { _id: new ObjectId(id) } //Query to find Item by ID
        const item =  await Item.findOne(query);
        res.status(200).send({message:"success",item})
        }
        catch(error){
            console.log("error in view Item",error);
        }

    }
    const viewAllItem = async(req,res)=>{
        try{
            const items = await Item.find();
            res.status(200).send({message:"success",items});
        }
        catch(error){
            console.log("error in viewAllItem",error);
        }
    }
    const deleteItem = async(req,res)=>{
        try{
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            await Item.deleteOne(query);
            res.status(200).send({message:"success"});
        }
        catch(error){
            console.log("error in deleteItem",error);
        }
    }
module.exports = {
    addItem,
    updateItem,
    viewItem,
    viewAllItem,
    deleteItem
}