const{createBooking,getBookings} = require("../controller/bookingController")
const route = require("express").Router()
// const isAdmin = require("../middlerWare/admin")
const authMiddleware = require("../middlerWare/auth")

route.get("/",authMiddleware,getBookings)
route.post("/",authMiddleware,createBooking)

module.exports = route