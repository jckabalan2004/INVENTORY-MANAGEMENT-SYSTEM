import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import {pool} from './dbClient.js'
import productsController from './controller/productsController.js'
import adminProductsController from './controller/admin/adminProductsController.js'
import adminTransactionsController from './controller/admin/adminTransactionsController.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')))



app.use('/products', productsController);

app.use('/admin/products', adminProductsController);

app.use('/admin/transactions', adminTransactionsController);

app.get('/health', async (req,res) => {
    try {
        await pool.query('SELECT 1')
        res.json({status : 'ok', database : 'connected'})
    } catch (err) {
        res.status(503).json({status : 'error', database : 'unreachable'})
    }
})

const listen = () => {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`server is listening to port ${PORT}`)
    })
}





listen();