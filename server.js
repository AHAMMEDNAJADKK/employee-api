const connectDB = require("./config/db");
const app = require("./app");

connectDB();  // connect to MongoDB

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
