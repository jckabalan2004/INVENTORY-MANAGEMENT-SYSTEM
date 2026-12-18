const URL = '/admin/transactions/transactions'




async function displayTransactions(){
    try{
        const response = await fetch (`${URL}`, {
            method : 'GET',
            headers : {
                'Content-Type' : 'application/json'
            }
        })

        const data = await response.json();
        renderTable(data.transactions);
    } catch (error) {
        console.error (error)
    }
}

 function renderTable(transactions) {
        const tbody = document.getElementById('transactionsBody')

        tbody.innerHTML = transactions.map(t => `
            <tr>
            <td>${new Date(t.created_at).toLocaleString()}</td>
            <td>${t.productname}</td>
            <td><span class="badge ${t.type === 'IN' ? 'delivered' : 'cancelled'}">${t.type === 'IN' ? 'Stock in' : 'Stock out'}</span></td>
            <td>${t.quantity} ${t.unit ?? ''}</td>
            <td>${t.note ?? ''}</td>
            </tr>
        `).join('');
    }

function openModal(id) {
    document.getElementById(id).classList.add('open');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('open');
}


async function openTransactionModal(){
    try {
        const response = await fetch('/admin/products/products')
        const data = await response.json();

        document.getElementById('transaction-productid').innerHTML = data.products.map(p => `
            <option value="${p.productid}">${p.productname} (stock: ${p.stock_quantity})</option>
        `).join('');

        document.getElementById('transaction-type').value = 'IN';
        document.getElementById('transaction-quantity').value = '';
        document.getElementById('transaction-note').value = '';
        document.getElementById('transaction-error').textContent = '';

        openModal('transactionModal');
    } catch (err) {
        console.error(err);
    }
}


async function submitTransaction(){
    try {
       const body = {
        productid : document.getElementById('transaction-productid').value,
        type : document.getElementById('transaction-type').value,
        quantity : parseInt(document.getElementById('transaction-quantity').value),
        note : document.getElementById('transaction-note').value
       }

       const response = await fetch('/admin/transactions/createTransaction',{
         method : 'POST',
         headers : {
            'Content-Type' : 'application/json'
         },
         body : JSON.stringify(body)
       })

       const data = await response.json();

       if (!response.ok) {
        document.getElementById('transaction-error').textContent = data.message
        return
       }

       closeModal('transactionModal')
       displayTransactions()
    } catch (err) {
        console.error(err);
    }
}

    displayTransactions();
