"use strict"
const url = "https://6901e2e3b208b24affe41b16.mockapi.io/products"
const products = document.getElementById("products")
const modalBack = document.querySelector('.modal-backdrop')
const adderForm = document.getElementById('form')
const searchInput = document.getElementById('search-inp')
const searchIcon = document.getElementById('search')

let editId = null;
async function getProduct() {
    try {
        const res = await fetch(url)
        const info = await res.json()
        products.innerHTML = ""
        info.forEach(el => {
            const proCard = document.createElement('div')
            proCard.classList.add('proCard')
            proCard.innerHTML=`
            <img src="${el.image}">
            <div style="display: flex; justify-content:space-between; align-items: center;">
            <button class="edit" data-id="${el.id}">Edit</button>
            <button class="delete" data-id="${el.id}">Delete</button>
            </div>
            <div class="about" style="display: flex;align-itmes:center; justify-content:space-between; margin: 10px 0px">
            <h3 class="name">${el.name}</h3>
            <h4 class="price">${el.price}$</h4>
            </div>
            <p class="description" style="padding: 0 15px 10px;">${el.desccription}</p>
            `
            products.append(proCard)
        });
    } catch (error) {
        console.log("Danggg" , error);
        
    }
    
}



getProduct()

function showModal(){
    const addButton = document.getElementById('adder')
    addButton.addEventListener("click",()=>{
        modalBack.classList.remove('hide')
    })
}
function closeModal(){
    const closer = document.getElementById("btn")
    closer.addEventListener('click',()=>{
        modalBack.classList.add('hide')
    })
}

closeModal()
showModal()

adderForm.addEventListener('submit', async (e)=>{
    e.preventDefault()
    const name = document.getElementById('enterName').value.trim()
    const enterPrice = document.getElementById('enterPrice').value.trim()
    const desscription = document.getElementById('desscription').value.trim()
    const proImage = document.getElementById('enterUrl').value.trim()

    if(!name || !enterPrice || !desscription || !proImage){
        alert("Iltimos hamma so'rovlarni to'ldiring!")
        return
    }

    let productInfo = {
        name,
        price : enterPrice,
        desccription :desscription,
        image : proImage
    } 

    try {
        if(editId){
            await fetch(`${url}/${editId}`,{
                method : 'PUT',
                headers: {  'Content-Type': 'application/json' },
                body: JSON.stringify(productInfo)
            })
        }else{
            await fetch(url,{
                method : 'POST',
                headers: {  'Content-Type': 'application/json' },
                body: JSON.stringify(productInfo)
            })
        }
        getProduct()
        modalBack.classList.add('hide')
        form.reset()
        editId = null;
    } catch (error) {
        console.log('danggg' , error);
        
    }
})

products.addEventListener('click', async (e)=>{
    const id = e.target.dataset.id;
    if (e.target.classList.contains('delete')) {
        if (confirm('Are you sure you want to delete this product?')) {
            await fetch(`${url}/${id}`, { method: 'DELETE' });
            getProduct();
        }
    }

    if (e.target.classList.contains('edit')) {
        try {
            const res = await fetch(`${url}/${id}`);
            const product = await res.json();

            document.getElementById('enterName').value = product.name;
            document.getElementById('enterPrice').value = product.price;
            document.getElementById('desscription').value = product.desccription;
            document.getElementById('enterUrl').value = product.image;

            modalBack.classList.remove('hide');
            form.querySelector('button[type="submit"]').textContent = "Update Product";
            editId = id;
        } catch (err) {
            console.log('Error editing product:', err);
        }
    }
})

searchIcon.addEventListener("click",async()=>{
    const finder = searchInput.value.trim().toLowerCase()
    try {
        let res = await fetch(url)
        let data = await res.json()
        let filter = data.filter(el=>el.name.toLowerCase().includes(finder))
        products.innerHTML = ""
        filter.forEach(el => {
            const proCard = document.createElement('div')
            proCard.classList.add('proCard')
            proCard.innerHTML=`
            <img src="${el.image}">
            <div style="display: flex; justify-content:space-between; align-items: center;">
            <button class="edit" data-id="${el.id}">Edit</button>
            <button class="delete" data-id="${el.id}">Delete</button>
            </div>
            <div class="about" style="display: flex;align-itmes:center; justify-content:space-between; margin: 10px 0px">
            <h3 class="name">${el.name}</h3>
            <h4 class="price">${el.price}$</h4>
            </div>
            <p class="description" style="padding: 0 15px 10px;">${el.desccription}</p>
            `
            products.append(proCard)
        });

    } catch (error) {
        console.log("danggg", error);
    }
    searchInput.value = ""
} )
