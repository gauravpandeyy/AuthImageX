require('dotenv').config()
const express=require("express")

const app=express()

const authRoutes=require('./routes/auth-routes')

const homeRoutes=require('./routes/home-routes')

const adminRoutes=require("./routes/admin-routes")

const uploadImageRoutes=require('./routes/image-routes')

const connectDB=require('./database/db')

app.use(express.json())

app.use("/api/auth",authRoutes)

app.use("/api/home",homeRoutes)

app.use("/api/admin",adminRoutes)

app.use("/api/image",uploadImageRoutes)

connectDB()

app.listen(process.env.PORT,()=>{
    console.log("Server running on port 4000");
})

