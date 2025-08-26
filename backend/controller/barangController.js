import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient

export const getBarang=async(req, res)=>{
try {
        const response = await prisma.databarang.findMany()
        res.status(200).json(response)
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}

export const getBarangById=async(req, res)=>{
 try {
        const response = await prisma.databarang.findUnique({
            where:{
                id_barang:Number(req.params.id)
            }
        })
        
        res.status(200).json(response)
    } catch (error) {
        res.status(401).json({message:error.message})
    }    

}

export const createBarang=async(req, res)=>{
 const {nama_barang,harga,stok}=req.body
     try {
        const response = await prisma.databarang.create({
            data:{
                //cara1
                nama_barang:nama_barang,
                harga:harga,
                stok:stok

            }
        })
        
        
        res.status(200).json(response)
    } catch (error) {
        res.status(401).json({message:error.message})
    }
}

export const updateBarang=async(req, res)=>{
 const {nama_barang,harga,stok}=req.body
     try {
        const response = await prisma.databarang.update({
             where:{
                id_barang:Number(req.params.id)
            },
            data:{
                //cara1
                 nama_barang:nama_barang,
                harga:harga,
                stok:stok
            }
        })
        
        
        res.status(200).json(response)
    } catch (error) {
        res.status(401).json({message:error.message})
    }
}

export const deleteBarang=async(req, res)=>{
     try {
        const response = await prisma.databarang.delete({
            where:{
                id_barang:Number(req.params.id)
            }
        })
        
        res.status(200).json(response)
    } catch (error) {
        res.status(401).json({message:error.message})
    }
}