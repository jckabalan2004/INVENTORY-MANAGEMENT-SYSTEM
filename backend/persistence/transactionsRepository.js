import {pool} from '../dbClient.js'



export async function createTransaction(transaction, client){
    const {rows} = await client.query(
        `INSERT INTO transactions (productid, type, quantity, note)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [transaction.productid, transaction.type, transaction.quantity, transaction.note])
    return rows[0];
}


export async function getAllTransactions(){
    const {rows} = await pool.query(
        `SELECT t.*, p.productname, p.unit
         FROM transactions t
         JOIN products p ON p.productid = t.productid
         ORDER BY t.created_at DESC`)
    return rows
}


export async function recentTransactions(limit){
    const {rows} = await pool.query(
        `SELECT t.*, p.productname, p.unit
         FROM transactions t
         JOIN products p ON p.productid = t.productid
         ORDER BY t.created_at DESC
         LIMIT $1`, [limit])
    return rows
}


export async function transactionsToday(){
    const {rows} = await pool.query('SELECT COUNT(*)::int AS count FROM transactions WHERE created_at >= CURRENT_DATE')
    return rows[0].count
}
