import {withTransaction} from '../dbClient.js'
import {getProductForUpdate, updateStock, productsCount, stockSummary} from '../persistence/productsRepository.js'
import {createTransaction, recentTransactions, transactionsToday} from '../persistence/transactionsRepository.js'

export const LOW_STOCK_LIMIT = 10


function inventoryError(message, status){
    const err = new Error(message)
    err.status = status
    return err
}

export async function recordStockMovement({productid, type, quantity, note}){
    const qty = Number(quantity)

    if (type !== 'IN' && type !== 'OUT') throw inventoryError('type must be IN or OUT', 400)
    if (!Number.isInteger(qty) || qty <= 0) throw inventoryError('quantity must be a positive whole number', 400)

    return withTransaction(async (client) => {
        const product = await getProductForUpdate(productid, client)
        if (!product) throw inventoryError('Product not found', 404)

        const newStock = type === 'IN' ? product.stock_quantity + qty : product.stock_quantity - qty
        if (newStock < 0) {
            throw inventoryError(`Insufficient stock: only ${product.stock_quantity} available`, 409)
        }

        await updateStock(productid, newStock, client)
        const transaction = await createTransaction({productid, type, quantity : qty, note}, client)

        return {transaction : transaction, stock_quantity : newStock}
    })
}


export async function getSummary(){
    const total = await productsCount()
    const stock = await stockSummary(LOW_STOCK_LIMIT)
    const today = await transactionsToday()
    const recent = await recentTransactions(5)

    return {
        totalProducts : total,
        lowStock : stock.low_stock,
        outOfStock : stock.out_of_stock,
        transactionsToday : today,
        recentTransactions : recent
    }
}
