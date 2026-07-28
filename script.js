let products=[
{
id:1,
name:"iPhone 15",
price:800
},
{
id:2,
name:"MacBook Pro",
price:1500
},
{
id:3,
name:"Smart Watch",
price:100
},
{
id:4,
name:"Headphones",
price:50
}
];


let cart=[];


function displayProducts(list){

let output="";

list.forEach(p=>{

output += `
<div class="card">

<h3>${p.name}</h3>

<p>Price: $${p.price}</p>

<button onclick="addCart(${p.id})">
Add Cart
</button>

</div>
`;

});

document.getElementById("products").innerHTML=output;

}


function addCart(id){

let product=products.find(p=>p.id==id);

cart.push(product);

displayCart();

}


function displayCart(){

let output="";

let total=0;


cart.forEach(item=>{

output += `
<p>
${item.name} - $${item.price}
</p>
`;

total += item.price;

});


document.getElementById("cart").innerHTML=output;

document.getElementById("total").innerHTML=
"Total Amount: $"+total;

}


function searchProduct(){

let value=document.getElementById("search").value.toLowerCase();


let result=products.filter(p=>
p.name.toLowerCase().includes(value)
);


displayProducts(result);

}


displayProducts(products);