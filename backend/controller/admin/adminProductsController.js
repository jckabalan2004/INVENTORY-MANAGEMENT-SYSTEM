import express from 'express'
import { getAllproducts, productsCount, createProduct, editProduct, deleteProduct} from '../../persistence/productsRepository.js'

const router = express.Router()

router.get('/products', async (req,res) =>{
    try{
        const data = await getAllproducts()
        res.json({products : data})
    } catch (err) {
        res.status(500).json({message : err.message})
    }
})


router.get('/count', async (req,res) =>{
    try{
        const data = await productsCount();
        res.json({productsCount : data})
    } catch(err) {
        res.status(500).json({message : err.message})
    }
})



router.post('/createProduct', async (req,res) => {
    try{
        const data = await createProduct(req.body);
        res.json({message : `${req.body.productname} added successfully`})
    } catch (err) { 
        res.status(500).json({message : err.message})
    }
})


router.patch('/editProduct/:id', async (req,res) => {
    try {
        const {id} = req.params;
        const fields = req.body;

        const edit = await editProduct(id, fields);
        res.json({message : `Changes Saved`})
    } catch (err) {
        res.status(500).json({mesage : err.message})
    }
})


router.delete('/deleteProduct/:id', async (req,res) => {
    try {
        const {id} = req.params;
        const del = await deleteProduct(id);
        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({message : err.message})
    }
})





export default router;