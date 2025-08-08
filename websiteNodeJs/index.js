
// var http = require("http");
// //bu kısımla http modulü açıldı sonraki request ve response dan önce yapılması gerek 

// var fs = require("fs"); 
//  //örneğin req.url ile res.write yerine bir html sayfası da gösterebiliriz bunu da fs(filesystem) ile yapabiliyoruz 
// const { error } = require("console");


// var server = http.createServer((req , res)=>{
//     console.log(req.url);

//     if(req.url == "/"){
//         fs.readFile("index.html" , (error , html)=>{
//             res.write(html);
//             res.end();
//         });
//         //res.write("<h1>AnaSayfa</h1>");
//     }
//     else if(req.url == "/Products"){

//          fs.readFile("Products.html" , (error , html)=>{
//             res.write(html);
//             res.end();
//         });

//         //res.write("<h1>Urunler</h1>");
//     }
//     else{

//          fs.readFile("404.html" , (error , html)=>{
//             res.write(html);
//             res.end();
//         });

//         //res.write("Sayfa Bulunamadı");
//     }  
    
// });  // bu kısımla da bir response ve request oluşturuldu sadece döndürmeyi durudurma olarak gelişi güzel ayarlandı 

 
// server.listen(3000 , ()=>{
//     console.log("node.js server at port 3000")
// }); // burda da server.listen la serverın çalışacağı port ayarlandı 

//--------------------------------------//
const { error } = require("console");
const express = require("express");
const app = express();

const db = require("./data/db");

app.set("view engine" , "ejs");
app.use(express.static("public"));
app.use(express.static("node_modules"));

// data = [
//     {
//         id:1,
//         name:"İphone14",
//         price:"40.000",
//         isActive:true,
//         imageUrl:"1.jpg"
//     },
//     {
//         id:2,
//         name:"İphone15",
//         price:"50.000",
//         isActive:false,
//         imageUrl:"2.png"
//     },
//     {
//         id:3,
//         name:"İphone16",
//         price:"60.000",
//         isActive:true,
//         imageUrl:"7.jpg"
//     }
// ];

//routes
app.use("/Products/:id", function(req,res){

    db.execute("select * from data")
    .then(result=>{
        console.log(result[0]);
        const data = result[0];
        const product = data.find(u=> u.id == parseInt(req.params.id));
        res.render("ProductDetails" , product);
    })
    .catch(error=>{
        console.log(error)
    })
    
});

app.use("/Products", function(req,res){
    db.execute("select * from data")
        .then(result=>{
            console.log(result[0]);
              res.render("Products" , { 
              urunler : result[0],
              isActive : true,
    });

        })
        .catch(error=>{
            console.log(error);
        })
}); 

app.use("/", function(req,res){
    res.render("index");
});

app.listen(3000, ()=>{
    console.log("listening on port 3000")
})