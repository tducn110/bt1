var arr =[];
function save(){
    var name=document.getElementById("name").value;
    var id =document.getElementById("id").value;
    var prdname=document.getElementById("prdname").value;
    var price=document.getElementById("price").value;
    var qty=document.getElementById("qty").value;

    var product = {
        name:name,
        id:id,
        prdname:prdname,
        price:price,
        qty:qty
    }
    arr.push(product);
    console.log(arr);
}

function show(){
    var html="";

    for (var i=0;i<arr.length;i++){

        var qty=parseFloat(arr[i].qty);
        var price=parseFloat(arr[i].price);

        var amount=qty*price;
        var discount=amount*0.15;
        var total=amount-discount;

        html+="<tr>";
        html += "<td>"+(i+1)+"</td>";
        html += "<td>"+arr[i].name+"</td>";
        html += "<td>"+arr[i].id+"</td>";
        html += "<td>"+arr[i].prdname+"</td>";
        html += "<td>"+arr[i].qty+"</td>";
        html += "<td>"+arr[i].price+"</td>";
        html += "<td>"+discount+"</td>";
        html += "<td>"+amount+"</td>";
        html += "<td>"+total+"</td>";
        html+="</tr>";

    }
    document.getElementById("tbody").innerHTML = html;
}   

function reset(){
    document.getElementById("name").value="";
    document.getElementById("id").value="";
    document.getElementById("prdname").value="";
    document.getElementById("price").value="";
    document.getElementById("qty").value="";
}