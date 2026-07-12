
    // 🔍 SEARCH
    const searchInput = document.getElementById("carSearch");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const value = this.value.toLowerCase().trim();
            const cards = document.querySelectorAll(".card");

            cards.forEach(card => {
                const titleEl = card.querySelector(".telephone-name");
                
                if (!titleEl) return;

                const title = titleEl.textContent.toLowerCase();

                if (value === "" || title.includes(value)) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }



    ////////////////////////////////// 1. Elementlarni chaqirib olish ////////////////////////////////////////\
const cart = document.querySelector('#cart')
const headerBtn = document.querySelector('.headerBtn')
const cartCount= document.querySelector('.cartCount')
const closeBtn = document.querySelector('#closeBtn')
const totalItems = document.querySelector('#totalItems')
const totalPrice = document.querySelector('#totalPrice')
const clearCart = document.querySelector('#clearCart')


const cartItems = document.querySelector('.cartItems')

/////////////////////////////////////// 2. Cart (savatcha) ochishyopish ///////////////////////////////////

headerBtn.addEventListener('click',  () => {
    cart.style.display = 'block'
})

closeBtn.addEventListener('click', () => {
    cart.style.display = 'none'
})




///////////////////////////////// 3. Savatcha yangi tovar qo'shish ///////////////////////
let count = 0
let total = 0

const addToCart = (imageId, titleId, priceId) => {
    //HTML dan tovar malumotlarni olish 
    let img = document.getElementById(imageId).src
    let title = document.getElementById(titleId).textContent
    let price = +document.getElementById(priceId).textContent


cartItems.innerHTML += `
<div class='cartItem'> 
<img src='${img}' alt='${title}'/>
<div>
<h3>${title}</h3>
<p>${price}</p>
</div>
</div>
`
count++
total += price

// natijalani chiqarish
cartCount.textContent = count
totalItems.textContent = count
totalPrice.textContent = total
}


/////////////////////////////////////////// 4. Savatchani tozalash ///////////////////////////////////////////
clearCart.addEventListener('click', () => {
    cartItems.innerHTML = ''

    count = 0
    total = 0

    cartCount.textContent = count
    totalItems.textContent = count
    totalPrice.textContent = total
})


    