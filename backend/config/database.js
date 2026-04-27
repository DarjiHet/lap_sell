// const mongoose = require("mongoose");

// const connectDatabase =()=>{
//     mongoose.connect(process.env.DB_URI,{userNewUrlParser:true,useUnifiedTopology:true,useCreateIndex:true}).then((data) => {
//         console.log(`Mongodb connected with server: ${data.connection.host}`);
//         });
// };






// module.exports = connectDatabase;

const mongoose = require("mongoose");

const connectDatabase = () => {
  mongoose
    .connect(process.env.DB_URI, {
      useNewUrlParser: true,         // Correct option for URL parsing
      useUnifiedTopology: true,      // Enables the new server discovery and monitoring engine
      writeConcern: { w: "majority"}
    })
    .then((data) => {
      console.log(`Mongodb connected with server: ${data.connection.host}`);
    })
    .catch((err) => {
      console.error("Database connection error:", err.message);
      // Graceful shutdown in case of error
      process.exit(1);
    });
};

module.exports = connectDatabase;
