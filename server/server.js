const express=require('express');
const app=express();
const bodyParser=require('body-parser');
const PORT=9292;
const cors=require('cors');
const mongoose=require('mongoose');
const config=require('./DB.js')
const productcatgRoute=require('./admin/productcatg.route.js');
const stateRoute=require('./admin/state.route.js');
const cityRoute=require('./admin/city.route.js');
const venderRoute=require('./vender/vender.route.js');
const productRoute=require('./product/product.route.js');
const customerRoute=require('./customer/customer.route.js');
const emailRoute=require("./emailmgt.js");
const paymentRoute=require('./payment.js');
const BillRoute=require('./customer/bill/bill.route.js');
const paymentdetailsRoute=require('./customer/bill/paymentdetails.route.js');
const emailactivationRoute=require('./emailactivation.js');

app.use(cors());
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());
app.use('/productcatg',productcatgRoute);
app.use("/state",stateRoute);
app.use("/city",cityRoute);
app.use("/vender",venderRoute);
app.use("/product",productRoute);
app.use("/customer",customerRoute);
app.use("/email",emailRoute);
app.use("/payment",paymentRoute);
app.use("/bill",BillRoute);
app.use("/paymentdetails",paymentdetailsRoute);
app.use("/emailactivation",emailactivationRoute);

mongoose.connect(config.URL).then(
    ()=>{console.log('Database is connected'+config.URL)},
    err=>{console.log('Can not connect to the database'+err)}
);
app.listen(PORT,function (){
    console.log('Server is running on Port:',PORT);
});