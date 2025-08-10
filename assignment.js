const express =require("express")
const app = express()
const uuid = require("uuid").v4()
const productDb= require("./PRODUCTS.json")
const fs = require("fs")
app.use (express.json())
const port = 4500

const writeFilefunc= (path,content)=>{
  fs.writeFile(path,JSON.stringify(content, null, 2),"utf-8", (err)=>{
    if (err){
      console.log(err.message)
    }else{
      console.log('File written successfully')
    }
  })
}

app.post("/createproduct", (req,res)=>{
const {storeName, goods,uniprice,quantity}=req.body

const newproduct = {
  id: uuid,
  storeName,
  goods,
  unitprice,
  quantity,
  totalprice:unitprice *quantity,
  isAvailable:true 
}
productDb.push(newproduct)
writeFilefunc("./PRODUCTS.json",productDb)

  return res.status(201).json({
   message: "product  created successfuly",
   data: newproduct,
  })
})

app.get("/getALLproducts", (req,res)=>{
  if (productDb.length===0){
    console.log("NO product available")
  }
  return res.status(201).json({
    message:'product retrieved successfully',
    data: productDb,
  })
})
app.put('/update product/:id', (req,res)=>{
  const {id}=req.params
  const {goods, unitprice,...others}=req.body
  const findObject=productDb.find((el)=>el.id===id)
  const findindex=productDb.findindex((el)=>el.id===findObject.id)
  const updateproduct={
    goods,
    unitprice,
    ...others,
  }
 const result = {...findObject,...updateproduct}
 productDb[findindex]=result
 writeFilefunc('./PRODUCTS.json',productDb)

 return res.status=(201).json({
  message: "product updated successfully",
  data:updatedproduct,
 })
 
})
app.delete('/delete-product/:id', (req,res)=>{
  const {id}=req.params
  const findindex2=productDb.findindex((el)=>el.id===id)
  console.log(findindex2)
  console.log(productDb)

const deletedproduct=productDb.splice(findindex2,1)
writeFilefunc('./PRODUCT.json', productDb)

return res.status(200).json({
  message:"products deleted successfully",
  data: deletedproduct,
})
})

app.listen(port, ()=>{
  console.log(`server is running on port ${port}`)
})