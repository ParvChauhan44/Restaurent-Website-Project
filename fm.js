const searchicon1 = document.querySelector('#searchicon1');
const srchicon1 = document.querySelector('#srchicon1');
const search1 = document.querySelector('#searchinput1');

searchicon1.addEventListener("click", function(){
    search1.style.display = "flex";
    searchicon1.style.display = "none";
})

const searchicon2 = document.querySelector('#searchicon2');
const srchicon2 = document.querySelector('#srchicon2');
const search2 = document.querySelector('#searchinput2');

searchicon2.addEventListener("click", function(){
    search2.style.display = "flex";
    searchicon2.style.display = "none";
})

const bar = document.querySelector('.fa-bars');
const cross = document.querySelector('#hdcross');
const headerbar = document.querySelector('.headerbar');

bar.addEventListener("click", function(){
    setTimeout(()=>{
        cross.style.display = "block";
    },200);
    headerbar.style.right = "0%";
})

cross.addEventListener("click",function(){
    cross.style.display= "none";
    headerbar.style.right = "-100%";
})


const cartIcon = document.querySelector('#cart_icon');
const cart = document.querySelector('.cart');
const cartClose = document.querySelector('#cart_close');
cartIcon.addEventListener('click', () => cart.classList.add("active"));
cartClose.addEventListener('click', () => cart.classList.remove("active"));

const addCartButtons = document.querySelectorAll(".add_cart");
addCartButtons.forEach(button => {
    button.addEventListener('click', event => {
        const productBox = event.target.closest(".product_box");
        addToCart(productBox);
    });
});

const cartContent = document.querySelector(".cart_content")
const addToCart = productBox => {
    const productImgSrc = productBox.querySelector("img").src;
    const productTitle = productBox.querySelector(".product_title").textContent;
    const productPrice = productBox.querySelector(".price").textContent;


    const cartItems = cartContent.querySelectorAll(".cart_product_title");
    for (let item of cartItems) {
        if (item.textContent === productTitle) {
            alert("This item is already in the cart.");
            return;
        }
    }

    const cartBox = document.createElement("div");
    cartBox.classList.add("cart_box");
    cartBox.innerHTML = `
     <img src="${productImgSrc}" class="cart_img">
                <div class="cart_detail">
                    <h2 class="cart_product_title">${productTitle}</h2>
                    <span class="cart_price">${productPrice}</span>
                    <div class="cart_quantity">
                        <button id="decrement">-</button>
                        <span class="number">1</span>
                        <button id="increment">-</button>
                    </div>
                </div>
                <i class="fa-solid fa-trash-arrow-up cart_remove"></i>
    `;

    cartContent.appendChild(cartBox);
    cartBox.querySelector(".cart_remove").addEventListener("click",()=>{
        cartBox.remove();

        updateCartCount(-1);
        updateTotalPrice();
    });



    cartBox.querySelector(".cart_quantity").addEventListener('click', event => {
        const numberElement = cartBox.querySelector(".number");
        const decrementButton = cartBox.querySelector("#decrement");
        let quantity = numberElement.textContent;

        if (event.target.id === "decrement" && quantity > 1) {
            quantity--;
            if (quantity === 1) {
                decrementButton.style.color = "#999";
            }
        } else if (event.target.id === "increment") {
            quantity++;
            decrementButton.style.color = "#333"
        }
        numberElement.textContent = quantity;

        updateTotalPrice();
    });

    updateCartCount(1);
    updateTotalPrice();
};

const updateTotalPrice = () => {
    const TotalPriceElement = document.querySelector(".total_price");
    const cartBoxes = cartContent.querySelectorAll(".cart_box");
    let total = 0;
    cartBoxes.forEach(cartBox =>{
        const priceElement = cartBox.querySelector(".cart_price");
        const quantityElement = cartBox.querySelector(".number");
        const price = priceElement.textContent.replace("₹","");
        const quantity = quantityElement.textContent;
        total += price*quantity; 
    });
    TotalPriceElement.textContent = `₹${total}`;
};


let cartItemCount = 0;
const updateCartCount = change => {
    const cartItemCountBadge = document.querySelector(".cart_item_count");
    cartItemCount += change;
    if (cartItemCount > 0){
        cartItemCountBadge.style.visibility = "visible";
        cartItemCountBadge.textContent = cartItemCount;
    }
    else{
        cartItemCountBadge.style.visibility = "hidden";
        cartItemCountBadge.textContent = "";
    }
}

const buyNowButton = document.querySelector(".btn_buy");
const msg = document.getElementById('message')
buyNowButton.addEventListener('click', () => {
    const cartBoxes = cartContent.querySelectorAll(".cart_box");
    if(cartBoxes.length === 0){
        msg.innerText = "⚠ Your cart is empty. Please add items to your cart before place order.";
        return ;
    }

    cartBoxes.forEach(cartBox => cartBox.remove());

    cartItemCount = 0;
    updateCartCount(0);

    updateTotalPrice();
    // alert("Thank you for your order!");
    msg.innerText = "Thank you for your order. Your order has been placed Successfully! ✅";
})