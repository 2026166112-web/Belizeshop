const products = [

{
    name:"Wireless Earbuds",
    price:"BZ$49.99",
    category:"electronics",
    condition:"New",
    seller:"BelizeShop",
    description:"Premium wireless earbuds with charging case and long battery life.",
    image:"https://picsum.photos/300?1"
},

{
    name:"Men's Sneakers",
    price:"BZ$75.00",
    category:"clothing",
    condition:"New",
    seller:"BelizeShop",
    description:"Comfortable everyday sneakers with modern design.",
    image:"https://picsum.photos/300?2"
},

{
    name:"Smart Watch",
    price:"BZ$89.99",
    category:"electronics",
    condition:"New",
    seller:"BelizeShop",
    description:"Track activity and notifications on the go.",
    image:"https://picsum.photos/300?3"
},

{
    name:"Women's Handbag",
    price:"BZ$65.00",
    category:"gifts",
    condition:"New",
    seller:"BelizeShop",
    description:"Stylish handbag perfect for everyday use.",
    image:"https://picsum.photos/300?4"
},

{
    name:"Coffee Maker",
    price:"BZ$120.00",
    category:"home",
    condition:"New",
    seller:"BelizeShop",
    description:"Modern coffee maker for your home.",
    image:"https://picsum.photos/300?5"
}

];

const productsContainer =
document.getElementById("products");

const searchResults =
document.getElementById("searchResults");

function renderProducts(items, container){

    container.innerHTML = "";

    items.forEach(product => {

        container.innerHTML += `

        <div class="product"
        onclick="openModal(
        '${product.name}',
        '${product.price}',
        '${product.image}',
        '${product.condition}',
        '${product.seller}',
        '${product.description}'
        )">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p class="price">
                ${product.price}
            </p>

        </div>

        `;

    });

}

renderProducts(products, productsContainer);
renderProducts(products, searchResults);

document
.querySelectorAll(".category")
.forEach(button => {

    button.addEventListener("click", () => {

        const category =
        button.dataset.category;

        if(category === "all"){

            renderProducts(
                products,
                productsContainer
            );

            return;

        }

        const filtered =
        products.filter(
            p => p.category === category
        );

        renderProducts(
            filtered,
            productsContainer
        );

    });

});

document
.getElementById("searchInput")
.addEventListener("keyup", (e) => {

    const value =
    e.target.value.toLowerCase();

    const filtered =
    products.filter(product =>
        product.name
        .toLowerCase()
        .includes(value)
    );

    renderProducts(
        filtered,
        searchResults
    );

});

function showPage(pageId){

    document
    .querySelectorAll(".page")
    .forEach(page => {

        page.classList.remove("active");

    });

    document
    .getElementById(pageId)
    .classList.add("active");

}

const modal =
document.getElementById("modal");

function openModal(
    name,
    price,
    image,
    condition,
    seller,
    description
){

    document
    .getElementById("modalTitle")
    .innerText = name;

    document
    .getElementById("modalPrice")
    .innerText = price;

    document
    .getElementById("modalCondition")
    .innerText = "Condition: " + condition;

    document
    .getElementById("modalSeller")
    .innerText = "Seller: " + seller;

    document
    .getElementById("modalDescription")
    .innerText = description;

    document
    .getElementById("modalImage")
    .src = image;

    modal.style.display = "flex";

}

document
.getElementById("closeModal")
.onclick = () => {

    modal.style.display = "none";

};

window.onclick = (e) => {

    if(e.target === modal){

        modal.style.display = "none";

    }

};
