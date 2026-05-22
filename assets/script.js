let allProducts = [];
fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data =>{
       allProducts= data
       console.log(allProducts)
       displayProducts(data)
       document.getElementById("loading").style.display = "none"
    })
// Error handling
    .catch(error => {
        console.error(error);
        // Step 3 UX Rule: Hide loading and show error to user
        document.getElementById('loading').style.display = 'none';

        document.getElementById('error').innerHTML = 'Failed to load products';
    });
    // STEP 4 - DISPLAY PRODUCTS FUNCTION
    function displayProducts(products) {
// Clear previous elements (vital for dynamic search filtering)
document.getElementById('products').innerHTML = '';
// Loop through products one by one
    products.forEach(product => {
// Generate dynamic HTML structure with Bootstrap grid spacing
        document.getElementById('products').innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card h-100 p-3">
                    <img src="${product.image}" height="200" style="object-fit:contain;">
                    <h5 class="mt-3"> 
                    ${product.title}
                    </h5>
                    <p>
                    Ksh ${product.price}
                    </p>
                </div>
            </div>
        `;
    });
}

// STEP 5 - SEARCH FEATURE

document.getElementById('search').addEventListener('keyup', function() {
    // Grab text and standardize to lowercase
    let searchValue = document.getElementById('search').value.toLowerCase();

    // Create a dynamic filtered array based on matches
    let filteredProducts = allProducts.filter(product => {
        return product.title.toLowerCase().includes(searchValue);
    });

    // Rebuild the user interface using filtered values
    displayProducts(filteredProducts);
});