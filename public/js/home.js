

async function productCount(){
    try {
        const response = await fetch ('/admin/products/count' , {
            method : 'GET'
        })

        const data = await response.json();
        console.log(data)
         document.getElementById('productCount').textContent = data.productsCount
    } catch (error) {
        console.error(error)
    }
}


productCount()


async function loadSummary(){
    try {
        const response = await fetch ('/admin/transactions/summary' , {
            method : 'GET'
        })

        const data = await response.json();
        document.getElementById('lowStock').textContent = data.lowStock
        document.getElementById('outOfStock').textContent = data.outOfStock
        document.getElementById('transactionsToday').textContent = data.transactionsToday

        document.getElementById('recentBody').innerHTML = data.recentTransactions.map(t => `
            <tr>
            <td>${new Date(t.created_at).toLocaleString()}</td>
            <td>${t.productname}</td>
            <td><span class="badge ${t.type === 'IN' ? 'delivered' : 'cancelled'}">${t.type === 'IN' ? 'Stock in' : 'Stock out'}</span></td>
            <td>${t.quantity}</td>
            <td>${t.note ?? ''}</td>
            </tr>
        `).join('');
    } catch (error) {
        console.error(error)
    }
}


loadSummary()
