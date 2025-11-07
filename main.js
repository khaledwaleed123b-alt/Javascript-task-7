////////////////products////////

const products = [
    {name: "Laptop", price: 25000, category: "Electronics",inStock:true,rating:4.7},
    {name: "Smartphone", price: 15000, category: "Electronics",inStock:true,rating:4.3},
    {name: "Headphones", price: 2000, category: "Electronics",inStock:false,rating:4.0},
    {name: "Refrigerator", price: 30000, category: "Appliances",inStock:true,rating:4.5},
    {name: "Microwave", price: 8000, category: "Appliances",inStock:false,rating:4.1},
    {name: "T-shirt", price: 500, category: "Clothing",inStock:true,rating:4.2},
    {name: "Jeans", price: 1200, category: "Clothing",inStock:true,rating:4.4},
    {name: "Jacket", price: 3000, category: "Clothing",inStock:false,rating:4.6},
    {name: "Novel", price: 400, category: "Books",inStock:true,rating:4.8},
    {name: "Cookbook", price: 600, category: "Books",inStock:true,rating:4.3}
];


// 1. Filter Products instock///////
const filterproducts = products.filter(product => product.inStock);

function displayFilteredProducts(title, items) {
    console.log(title);
    items.forEach(product => {
        console.log(`✅- ${product.name} - (${product.category}): $${product.price}, Rating:⭐ ${product.rating}`);
    })};

    displayFilteredProducts("🟢المنتجات المتوفرة", filterproducts);

/////////////////////////////////////////////////////////////////////

// 2. filter Products by Price///////

const affordableProducts = products.filter(product => product.price < 1000);

function displayAffordableProducts(title, items) {
    console.log(title);
    items.forEach(product => {
        console.log(`✅- ${product.name} - (${product.category}): $${product.price}, Rating:⭐ ${product.rating}`);
    })};

    displayAffordableProducts("المنتجات الارخص من1000📉", affordableProducts);
/////////////////////////////////////////////////////////////////////

// 3. filter Products by Rating///////

const highlyRatedProducts = products.filter(product => product.rating >= 4.5);

function displayHighlyRatedProducts(title, items) {
    console.log(title);
    items.forEach(product => {
        console.log(`✅- ${product.name} - (${product.category}): $${product.price}, Rating:⭐ ${product.rating}`);
    })};

    displayHighlyRatedProducts("⭐المنتجات ذات التقييم العالي 4.5", highlyRatedProducts);
/////////////////////////////////////////////////////////////////////

///////////////////////filter by category and price///////////

const filteredbyCategoryandPrice = products.filter(product =>
    (product.category === "Clothing") && (product.price < 5000) && (product.inStock));



function displayFilteredByCategoryAndPrice(title, item) {
    console.log(title);
item.forEach(product => {
        console.log(`✅- ${product.name} - (${product.category}): $${product.price}, Rating:⭐ ${product.rating}`);
    })};
    
 displayFilteredByCategoryAndPrice("👕👖الملابس ذات سعر اقل من 5000 و متوفرة" ,filteredbyCategoryandPrice);