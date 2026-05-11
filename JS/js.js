var ProductName=document.getElementById("ProductName");
var prodctPrice=document.getElementById("prodctPrice");
var ProductCate=document.getElementById("ProductCate");
var ProductDace=document.getElementById("ProductDace");
var MainBtn=document.getElementById("mainBtn");
var ProductList=[];
var Update;
var incase="create";

if (localStorage.getItem("LIST")!=null) {
  ProductList=JSON.parse(localStorage.getItem("LIST"))
  displayproduct()
}else{
  ProductList=[]
}

function addProduct() {
  var Product={
    name:ProductName.value,
    Price:prodctPrice.value,
    cate:ProductCate.value,
    cace:ProductDace.value,
  }
  if (incase==="create") {
    ProductList.push(Product)
localStorage.setItem("LIST",JSON.stringify(ProductList))
console.log(ProductList);
displayproduct();
clearProduct()
  }else{
ProductList[Update]=Product
displayproduct()
MainBtn.innerText="Add Product"
incase="create"
displayProduct()
localStorage.setItem("LIST",JSON.stringify(ProductList))
  }
ProductList.push(Product)
localStorage.setItem("LIST",JSON.stringify(ProductList))
console.log(ProductList);
displayproduct();
clearProduct()
}
function displayproduct() {
  var can=``
  for (var i =0; i < ProductList.length; i++) {
    can+=`<tr>
                <td>${i+1}</td>
                <td>${ProductList[i].name}</td>
                <td>${ProductList[i].Price}</td>
                <td>${ProductList[i].cate}</td>
                <td>${ProductList[i].cace}</td>
                <td><button onclick="updatrProduct(${i})" class="btn btn-outline-warning">Update</button></td>
               <td><button onclick="DeleteProduct(${i})" class="btn btn-outline-danger">Delete</button></td>

            </tr>
`
    
  }
  document.getElementById("bad").innerHTML=can;
}

function clearProduct(){
  ProductName.value="";
  ProductCate.value="";
  ProductDace.value="";
  prodctPrice.value="";
}

function DeleteProduct(index) {
ProductList.splice(index,1)
displayproduct()
localStorage.setItem("LIST",JSON.stringify(ProductList))  
}

function updatrProduct(index) {
  ProductName.value=ProductList[index].name;
  ProductCate.value=ProductList[index].parse;
  ProductDace.value=ProductList[index].cate;
  prodctPrice.value=ProductList[index].cace;
  MainBtn.innerText="Update Product"
  Update=index;
  incase="Update"

}
