
let ota = document.querySelector(".ota");

fetch("https://dummyjson.com/products")
    .then((data) => data.json())
    .then((res) => {
        res.products.map((mahsulot) => {
            let bola = document.createElement("div");
            bola.classList.add("bola");

            bola.innerHTML = `
                <h1 class="id">ID: ${mahsulot.id}</h1>
                <p class="price">Title: ${mahsulot.title}</p>
                <p class="price">Description: ${mahsulot.description}</p>
                <p class="price">Category: ${mahsulot.category}</p>
                <p class="price-1">Price: ${mahsulot.price}</p>
                <img src="${mahsulot.thumbnail}" alt="">
            `;

            ota.appendChild(bola);
        });
    });
