const URL = '/admin/products/products'




let productsList = [];



async function displayProducts(){
    try{
        const response = await fetch (`${URL}`, {
            method : 'GET',
            headers : {
                'Content_type' : 'application/json'
            }
        })

        const data = await response.json();
        productList = data.products
        renderTable(productList);
    } catch (error) { 
        console.error (error)
    }
}

 function stockClass(stock) {
        if (stock === 0) return 'out-of-stock'
        if (stock <= 10) return 'low-stock'
        return ''
    }

 function renderTable(products) {
        const tbody = document.getElementById('productsBody')

        tbody.innerHTML = products.map(p => `
            <tr class="${stockClass(p.stock_quantity)}">
            <td>${p.productname}</td>
            <td>₱${p.price}</td>
            <td>${p.stock_quantity}</td>
            <td>${p.unit}</td>
            <td>${p.is_available ? 'Yes' : 'No'}</td>
            <td> <button onclick="openEditModal('${p.productid}')"> Edit </button> 
            <button onclick = "openDeleteModal('${p.productid}', '${p.producttname}')"> Delete </button>
            </td>
           
            </tr>
        `).join('');
    }

function openModal(id) {
    document.getElementById(id).classList.add('open');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('open');
}


function openCreateModal(){
     document.getElementById('create-productname').value = '';
    document.getElementById('create-price').value = '';
    document.getElementById('create-stock_quantity').value = '';
    document.getElementById('create-unit').value = '';
    document.getElementById('create-description').value = '';
    document.getElementById('create-is_available').checked = true;

    openModal('createModal');
}



async function submitCreate(){
    try {
       const body = {
        productname : document.getElementById('create-productname').value,
        price: parseFloat(document.getElementById('create-price').value),
        stock_quantity: parseInt(document.getElementById('create-stock_quantity').value),
        unit: document.getElementById('create-unit').value,
        description: document.getElementById('create-description').value,
        is_available: document.getElementById('create-is_available').checked
       }

       const response = await fetch('/admin/products/createProduct',{
         method : 'POST',
         headers : {
            'Content-Type' : 'application/json'
         },
         body : JSON.stringify(body)
       })

       const data = await response.json();
       displayProducts()
       closeModal('createModal')
    } catch (err) {
        consol.error(err);
    }
}

function openEditModal(id) {

    const product = productList.find(p => p.productid === id);
    document.getElementById('edit-id').value = product.productid;
    document.getElementById('edit-productname').value = product.productname;
    document.getElementById('edit-price').value = product.price;
    document.getElementById('edit-stock_quantity').value = product.stock_quantity;
    document.getElementById('edit-unit').value = product.unit;
    document.getElementById('edit-description').value = product.description;
    document.getElementById('edit-is_available').checked = product.is_available;

    openModal('editModal');
}


async function submitEdit(){

    try {
        const id = document.getElementById('edit-id').value
        const body = {
            productname: document.getElementById('edit-productname').value,
            price: parseFloat(document.getElementById('edit-price').value),
            stock_quantity: parseInt(document.getElementById('edit-stock_quantity').value),
            unit: document.getElementById('edit-unit').value,
            description: document.getElementById('edit-description').value,
            is_available: document.getElementById('edit-is_available').checked
        };
        const response = await fetch(`/admin/products/editProduct/${id}`, {
            method : 'PATCH',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify(body)
        });
        const data = await response.json();
        console.log(data)
        closeModal('editModal')
        displayProducts();
    } catch (err){
         console.error(err);
    }
}

let deleteTargetID = null

function openDeleteModal(id, productName){
    const product = productList.find(p => p.productid === id)
    document.getElementById('delete-productname').textContent = product.productname;

    deleteTargetID = id

    openModal('deleteModal');
}

async function confirmDelete () {

    try{

    const id = deleteTargetID

    const response = await fetch(`/admin/products/deleteProduct/${id}`, {
        method : 'delete',
        headers : {
            'Content-Type' : 'application/json'
        }
    });
    const data = await response.json()
    closeModal('deleteModal')
    displayProducts();
    

    } catch (err) {
        console.error(err);
    }
}

    displayProducts();