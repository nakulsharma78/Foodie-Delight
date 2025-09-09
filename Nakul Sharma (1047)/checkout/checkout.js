// // let listCart = [];
// // function checkCart(){
// //         var cookieValue = document.cookie
// //         .split('; ')
// //         .find(row => row.startsWith('listCart='));
// //         if(cookieValue){
// //             listCart = JSON.parse(cookieValue.split('=')[1]);
// //         }
// // }
// // checkCart();
// // addCartToHTML();
// // function addCartToHTML(){
// //     // clear data default
// //     let listCartHTML = document.querySelector('.returnCart .list');
// //     listCartHTML.innerHTML = '';

// //     let totalQuantityHTML = document.querySelector('.totalQuantity');
// //     let totalPriceHTML = document.querySelector('.totalPrice');
// //     let totalQuantity = 0;
// //     let totalPrice = 0;
// //     // if has product in Cart
// //     if(listCart){
// //         listCart.forEach(product => {
// //             if(product){ 
// //                 let newCart = document.createElement('div');
// //                 newCart.classList.add('item');
// //                 newCart.innerHTML = 
// //                     `<img src="${product.image}">
// //                     <div class="info">
// //                         <div class="name">${product.name}</div>
// //                         <div class="price">₹${product.price}</div>
// //                     </div>
// //                     <div class="quantity">${product.quantity}</div>
// //                     <div class="returnPrice">₹${product.price * product.quantity}</div>`;
// //                 listCartHTML.appendChild(newCart);
// //                 totalQuantity = totalQuantity + product.quantity;
// //                 totalPrice = totalPrice + (product.price * product.quantity);
// //             }
// //         })
// //     }
// //     totalQuantityHTML.innerText = totalQuantity;
// //     totalPriceHTML.innerText = '₹' + totalPrice;
// //     var amount = totalPrice;
// // }
// let listCart = [];
// function checkCart() {
//     var cookieValue = document.cookie
//         .split('; ')
//         .find(row => row.startsWith('listCart='));
//     if (cookieValue) {
//         listCart = JSON.parse(cookieValue.split('=')[1]);
//     }
// }
// checkCart();
// addCartToHTML();

// function addCartToHTML() {
//     // clear data default
//     let listCartHTML = document.querySelector('.returnCart .list');
//     listCartHTML.innerHTML = '';

//     let totalQuantityHTML = document.querySelector('.totalQuantity');
//     let totalPriceHTML = document.querySelector('.totalPrice');
//     let totalQuantity = 0;
//     let totalPrice = 0;

//     // if has product in Cart
//     if (listCart) {
//         listCart.forEach(product => {
//             if (product) {
//                 let newCart = document.createElement('div');
//                 newCart.classList.add('item');
//                 newCart.innerHTML = 
//                     `<img src="${product.image}">
//                     <div class="info">
//                         <div class="name">${product.name}</div>
//                         <div class="price">₹${product.price}</div>
//                     </div>
//                     <div class="quantity">${product.quantity}</div>
//                     <div class="returnPrice">₹${product.price * product.quantity}</div>`;
//                 listCartHTML.appendChild(newCart);
//                 totalQuantity = totalQuantity + product.quantity;
//                 totalPrice = totalPrice + (product.price * product.quantity);
//             }
//         });
//     }
//     totalQuantityHTML.innerText = totalQuantity;
//     totalPriceHTML.innerText = '₹' + totalPrice;

//     // Store totalPrice in localStorage to be used in payment.js
//     localStorage.setItem('totalPrice', totalPrice);
// }




let listCart = [];
function checkCart() {
    var cookieValue = document.cookie
        .split('; ')
        .find(row => row.startsWith('listCart='));
    if (cookieValue) {
        listCart = JSON.parse(cookieValue.split('=')[1]);
    }
}
checkCart();
addCartToHTML();

function addCartToHTML() {
    // Clear default data
    let listCartHTML = document.querySelector('.returnCart .list');
    listCartHTML.innerHTML = '';

    let totalQuantityHTML = document.querySelector('.totalQuantity');
    let totalPriceHTML = document.querySelector('.totalPrice');
    let totalQuantity = 0;
    let totalPrice = 0;

    // If there are products in the cart
    if (listCart) {
        listCart.forEach(product => {
            if (product) {
                let newCart = document.createElement('div');
                newCart.classList.add('item');
                newCart.innerHTML = 
                    `<img src="${product.image}">
                    <div class="info">
                        <div class="name">${product.name}</div>
                        <div class="price">₹${product.price}</div>
                    </div>
                    <div class="quantity">${product.quantity}</div>
                    <div class="returnPrice">₹${product.price * product.quantity}</div>`;
                listCartHTML.appendChild(newCart);
                totalQuantity += product.quantity;
                totalPrice += (product.price * product.quantity);
            }
        });
    }

    totalQuantityHTML.innerText = totalQuantity;
    totalPriceHTML.innerText = '₹' + totalPrice;

    // Store totalPrice in localStorage to be used in payment.js
    localStorage.setItem('totalPrice', totalPrice);
}




