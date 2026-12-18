import express from 'express';
import {getAllproducts} from '../persistence/productsRepository.js';

const router = express.Router()



router.get('/customer/products', async (req,res) =>{

    try {
    const data = await getAllproducts()
    res.json({products : data})
    } catch (err){
        res.status(500).json({message : err.message})
    }
});






export default router;