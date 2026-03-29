const database = require("../Database/dataBase");
const { verifyToken } = require("../Auth/auth");

const getstudentdata=async(req,res)=>{
      try{
    //         const token = req.headers.authorization;
    //     if (!token) {
    //       return res.status(401).json({
    //         message: "Access denied. No token provided."
    //       });
    //     }
    
    //     verifyToken(token);
       const db=await database.connectDB();
       const result = await db.collection("Students").find({}).toArray()
        res.send({
            "status": 200,
            "message": result
        })
    }
    catch(err)
{
      res.send({
        "status": 500,
        "message": "something went wrong"+err,
        
    })
}}
const insertstudentdata= async (req,res) => {
    try{ 
      //const token = req.headers.authorization;
  // if (!token) {
      //return res.status(401).json({
       // message: "Access denied. No token provided."
      //});
    //}

    //verifyToken(token);
     const db=await database.connectDB();
    const result = await db.collection("Students").insertOne(req.body);
    if(result.acknowledged==true)
     {
      res.send({
        "status": 200,
        "message": "record inserted successfully",
      })
     }
   else
   {
     res.send({
        
        "message": "something went wrong , please try again", 
    })
  }
}
catch(err)
{
      res.send({
        "status": 500,
        "message": "something went wrong"+err,
        
    })
}
}

const updatestudentdata=  async(req,res) =>{
    try{ //const token = req.headers.authorization;
    //if (!token) {
      //return res.status(401).json({
       // message: "Access denied. No token provided."
     // });
    //}

    //verifyToken(token);
         const db=await database.connectDB();
    const result = await db.collection("Students").updateOne({id:req.params.id}, { $set: req.body  });
        if(result.acknowledged==true && result.matchedCount>0)
    {
    res.send({
        "status": 200,
        "message": "record updated successfully",
         
    })
   }
   else
   {
     res.send({
        
        "message": "something went wrong , please try again",
         
    })
   }
}       
    catch(err){
        res.send({
        "status": 500,
        "message" : "something went wrong"+err,
        })
    }
    } 

   const deletestudentdata= async(req,res) => {
    try{ 
    //     const token = req.headers.authorization;
    // if (!token) {
    //   return res.status(401).json({
    //     message: "Access denied. No token provided."
    //   });
    // }

    // verifyToken(token);
         const db=await database.connectDB();
    const result = await db.collection("Students").deleteOne({id:req.params.id});
     if(result.acknowledged==true && result.deletedCount>0)
    {
    res.send({
        "status": 200,
        "message": "record deleted successfully",
        "result":result
         
    })
   }
   else
   {
     res.send({
        
        "message": "Record not found , please try again with diffrent name",
         
    })
   }}
    catch(err){
        res.send({
            "status": 400,
            "message": "something went wrong"+err,
        })
    }
}


module.exports={getstudentdata,insertstudentdata,updatestudentdata,deletestudentdata}