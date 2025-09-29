let foodCart = [];


fetch("data.json")
.then(res => res.json())
.then(data => {
    const grid = document.getElementById("foodGrid");
  

data.forEach((item, index) => {
  //create div
  const card = document.createElement("div")  ;
  card.classList.add("item");

  card.innerHTML = `
      <div class="image">
            <img src="${item.image.desktop}" alt="">
          </div>
          <div class="btn">
             <button class="button" data-index="${index}">
              <img src="./assets/images/icon-add-to-cart.svg" alt="cart-icon">
              Add to Cart
            </button>
          </div>

          <div class="text">
           <p>${item.category}</p>
           <h4>${item.name}</h4>
           <h5>$${item.price.toFixed(2)}</h5>
          </div>
  `;
  grid.appendChild(card);
});

//handle the button 

const button = document.querySelectorAll(".button");
button.forEach((btn) => {

  btn.addEventListener("click", function() {
    const idx = this.dataset.index;
    const selectedItem = data[idx];

    // if item not in cart add with 1 qty

    let existing = foodCart.find(x => x.name === selectedItem.name);

    if(!existing) {
      foodCart.push({...selectedItem, qty: 1});

      const imageEl = this.closest(".item").querySelector(".image img");
      imageEl.classList.add("active");

      this.innerHTML = `
      <span class="circle minus"><img src="./assets/images/icon-decrement-quantity.svg" /></span>
       <span class="qty">1</span>
       <span class="circle plus"><img src="./assets/images/icon-increment-quantity.svg" /></span>
      `;
      this.style.backgroundColor = "hsl(14, 86%, 42%)";

      const minus = this.querySelector(".minus");
      const plus = this.querySelector(".plus");
      const qtyText = this.querySelector(".qty");

      minus.addEventListener("click", (e) => {
        e.stopPropagation();

        let existingItem = foodCart.find(x => x.name === selectedItem.name);

        if(existingItem) {

          existingItem.qty--;
          if(existingItem.qty <= 0){
            foodCart = foodCart.filter(x => x.name !== selectedItem.name);
            this.innerHTML = `  <img src="./assets/images/icon-add-to-cart.svg" alt="cart-icon">
                  Add to Cart
                `;
                this.style.backgroundColor = "";

                const imageEl = this.closest(".item").querySelector(".image img");
                imageEl.classList.remove("active");
          } else{
            qtyText.textContent = existingItem.qty;
          }
        }
        renderCart();
       
      });

      plus.addEventListener("click", (e) => {
        e.stopPropagation();

        let existingItem = foodCart.find(x => x.name === selectedItem.name);

        if(existingItem){

          existingItem.qty++;
          qtyText.textContent = existingItem.qty;
        }
      renderCart();
      });
       renderCart();
    }
  })
})
  renderCart();
})

//render cart 

function renderCart(){
  const cart = document.querySelector(".cart");
  const cartContainer = document.querySelectorAll(".cart-container");


   cart.querySelectorAll(".cart-container, .empty").forEach((c) => c.remove());

  let totalPrice = 0;

  if(foodCart.length === 0) {
       const emptyDiv = document.createElement("div");
   emptyDiv.classList.add("empty");

   const emptyImg = document.createElement("img");
   emptyImg.src = "./assets/images/illustration-empty-cart.svg";
   emptyImg.classList.add("empty-cart-img");

   const emptyMsg = document.createElement("p");
   emptyMsg.textContent = "Your added items will appear here";

   emptyDiv.appendChild(emptyImg);
   emptyDiv.appendChild(emptyMsg);
   cart.appendChild(emptyDiv);

   cart.querySelector(".order-total").style.display = "none";
   cart.querySelector(".carbon").style.display = "none";
   cart.querySelector(".confirm-btn").style.display = "none";

    cart.querySelector("h1").textContent = "Your Cart (0)";

    return;

  } else{
       foodCart.forEach((item) => {
    const itemTotal = (item.price * item.qty).toFixed(2);
    totalPrice += item.price * item.qty;

    const div = document.createElement("div");
    div.classList.add("cart-container");
    div.innerHTML = `
          <div class="final">
          <h4>${item.name}</h4>
          <div class="total">
            <h5 >${item.qty} x</h5>
            <h5>$${item.price.toFixed(2)}</h5>
            <h5>$${itemTotal}</h5>
          </div>
       </div>
            <div class="remove">
              <div class="remove-btn">
  
                <img src="./assets/images/icon-remove-item.svg" alt="">
              </div>
          </div>
      </div>
    `;

    //remove button

    div.querySelector(".remove-btn").addEventListener("click", () => {

      const removedItemName = item.name;
      foodCart = foodCart.filter((x) => x.name !== removedItemName);
      renderCart();

      const productButtons = document.querySelectorAll(".button");
      productButtons.forEach(btn => {
       const productItem = btn.closest(".item");
       if(!productItem) return;

       const productNameElement = productItem.querySelector(".text h4");
       const productName = productNameElement ? productNameElement.textContent.trim() : '';
        if(productName === removedItemName) {
         
          
              btn.innerHTML = `
          <img src="./assets/images/icon-add-to-cart.svg" alt="cart-icon">
          Add to Cart
        `;
         btn.style.backgroundColor = "";

          const imageEl = productItem.querySelector(".image img");
          if(imageEl){

            imageEl.classList.remove("active");
          }
          
        }
      })
    });
    cart.insertBefore(div, cart.querySelector(".order-total"));
  });

  cart.querySelector(".order-total").style.display = "flex";
  cart.querySelector(".carbon").style.display = "flex";
  cart.querySelector(".confirm-btn").style.display = "block";

  cart.querySelector(".order-total h4").textContent = "$" + totalPrice.toFixed(2);

  cart.querySelector("h1").textContent = `Your Cart (${foodCart.length})`;
  }




}

//

const confirmBtn = document.querySelector(".confirm-btn");

document.addEventListener('click', function(e) {
   
    if (e.target.closest('.confirm-btn')) {
        console.log("Confirm button clicked!");
        
        const confirmationSection = document.querySelector(".overlay-confirmation");
        const confirmationModel = document.querySelector("#confirmation-model");
        const orderModel = confirmationModel.querySelector(".order-model");
        
        
        orderModel.innerHTML = "";
        let totalPrice = 0;

     

       
        foodCart.forEach(item => {
            const itemTotal = (item.price * item.qty).toFixed(2);
            totalPrice += item.price * item.qty;

            const orderItem = document.createElement("div");
            orderItem.classList.add("main");
            orderItem.innerHTML = `
                <div class="left">
                    <img src="${item.image.thumbnail}" alt="">
                    <div class="order-details">
                        <h5>${item.name}</h5>
                        <div class="Qp">
                            <p>${item.qty} x</p>
                            <p>@ $${item.price.toFixed(2)}</p>
                        </div>
                    </div>
                </div>
                <h4>$${itemTotal}</h4>
            `;
            orderModel.appendChild(orderItem);
        });

        const totalDiv = document.createElement("div");
        totalDiv.classList.add("order-sum");
        totalDiv.innerHTML = `
            <p>Order Total</p>
            <h4>$${totalPrice.toFixed(2)}</h4>
        `;
        orderModel.appendChild(totalDiv);

       
        confirmationSection.classList.add("show");
    }
});


document.addEventListener('click', function(e) {
    if (e.target.classList.contains('new-order')) {
        const confirmationSection = document.querySelector(".overlay-confirmation");
        confirmationSection.classList.remove("show");
        foodCart = [];
        renderCart();

      const productButtons = document.querySelectorAll(".button");
      productButtons.forEach(btn => {
          btn.innerHTML = `  <img src="./assets/images/icon-add-to-cart.svg" alt="cart-icon">
          Add to Cart
        `;
        btn.style.backgroundColor = ""; 
        
         const imageEl = btn.closest(".item").querySelector(".image img");
            imageEl.classList.remove("active");
      });
    }
});