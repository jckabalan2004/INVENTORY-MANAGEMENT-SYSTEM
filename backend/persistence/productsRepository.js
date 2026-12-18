import {pool} from '../dbClient.js'



export async function getAllproducts(){
    try {
        const {rows} = await pool.query('SELECT * FROM products ORDER BY created_at')
        return rows
    } catch (error) {
        console.error("failed to fetch product :", error)
        throw error
    }
}



export async function productsCount(){
    try{

    const {rows} = await pool.query('SELECT COUNT(*)::int AS count FROM products')

    return rows[0].count;

    } catch (err) {
        throw err
    }
}


export async function createProduct (product){
  try {

        const {rows} = await pool.query(
            `INSERT INTO products (productname, price, stock_quantity, unit, description, is_available)
             VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [product.productname, product.price, product.stock_quantity ?? 0, product.unit, product.description ?? '', product.is_available ?? true])
        return rows[0];
  } catch (err){
    console.error(err)
  }
}


export async function editProduct(id, fields) {
   
    const columns = ['productname', 'price', 'stock_quantity', 'unit', 'description', 'is_available'].filter(c => c in fields)
    const sets = columns.map((c, i) => `${c} = $${i + 1}`).join(', ')
    const values = columns.map(c => fields[c])

    const {rows} = await pool.query(
        `UPDATE products SET ${sets}, updated_at = NOW() WHERE productid = $${columns.length + 1} RETURNING *`,
        [...values, id])
    return rows;
}


export async function deleteProduct(id) {
    try {
    await pool.query('DELETE FROM products WHERE productid = $1', [id])
    } catch(err) {
        console.error(err)
    }

}


export async function getProductForUpdate(id, client) {
    const {rows} = await client.query('SELECT * FROM products WHERE productid = $1 FOR UPDATE', [id])
    return rows[0]
}


export async function updateStock(id, quantity, client) {
    await client.query('UPDATE products SET stock_quantity = $1, updated_at = NOW() WHERE productid = $2', [quantity, id])
}


export async function stockSummary(lowLimit){
    const {rows} = await pool.query(
        `SELECT
            COUNT(*) FILTER (WHERE stock_quantity = 0)::int AS out_of_stock,
            COUNT(*) FILTER (WHERE stock_quantity > 0 AND stock_quantity <= $1)::int AS low_stock
         FROM products`, [lowLimit])
    return rows[0]
}
