import express from 'express'
import { getAllTransactions } from '../../persistence/transactionsRepository.js'
import { recordStockMovement, getSummary } from '../../service/inventoryService.js'

const router = express.Router()

router.get('/transactions', async (req,res) =>{
    try{
        const data = await getAllTransactions()
        res.json({transactions : data})
    } catch (err) {
        res.status(500).json({message : err.message})
    }
})


router.get('/summary', async (req,res) =>{
    try{
        const data = await getSummary()
        res.json(data)
    } catch (err) {
        res.status(500).json({message : err.message})
    }
})


router.post('/createTransaction', async (req,res) => {
    try{
        const data = await recordStockMovement(req.body);
        res.json({message : 'Transaction recorded', stock_quantity : data.stock_quantity})
    } catch (err) {
        res.status(err.status || 500).json({message : err.message})
    }
})



export default router;
