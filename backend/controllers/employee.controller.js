import { query } from "../db.js";

const getEmployees = async(req,res)=>{
    try{
        const {rows}=await query('SELECT * FROM employee');
        // console.log(rows);
        return res.status(200).json({
            success:true,
            data:rows
        })
    }
    catch(error){
        console.log("Employees cannot be fetched :",error);
        return res.status(500).json({
            success:false,
            message:"Employees cannot be fetched."
        })
    }
}

const createEmployee = async(req,res)=>{

    const {name,email,job,rate,isactive}=req.body;

    try{
        const {rows} = await query('INSERT INTO EMPLOYEE (name,email,job,rate,isactive) VALUES ($1,$2,$3,$4,$5) RETURNING *',
            [name,email,job,rate,isactive]
        );
        return res.status(200).json({
            success:true,
            message:"Employee created successfully.",
            data:rows[0]
        })
    }
    catch(error){
        console.log('Employee cannot be created.');
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Employee cannot be created."
        })
    }
}

const updateEmployee = async(req,res)=>{

    const {name,email,job,rate,isactive}=req.body;
    const {id}=req.params;

    try{

        const {rows} = await query("UPDATE EMPLOYEE SET name=$1,email=$2,job=$3,rate=$4,isactive=$5 WHERE id=$6 RETURNING *",
            [name,email,job,rate,isactive,id]
        )

        // console.log(rows[0]);
        return res.status(200).json({
            success:true,
            message:"Employee Updated Successfully",
            data:rows[0]
        })
    }
    catch(error){
        console.log('Employee cannot be updated');
        console.log(error);
        return res.status(200).json({
            success:false,
            message:"Employee cannot be updated."
        })
    }
}

const deleteEmployee = async(req,res)=>{
    const {id}=req.params;
    try{
        const {rows} = await query('DELETE FROM EMPLOYEE WHERE id=$1 RETURNING *',
            [id]
        );

        return res.status(200).json({
            success:true,
            message:"Employee Deleted successfully.",
            data:rows[0]
        })
    }   
    catch(error){
        console.log("Employee cannot be deleted.");
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Employee cannot be deleted."
        })
    }
}

export {getEmployees,createEmployee,updateEmployee,deleteEmployee}