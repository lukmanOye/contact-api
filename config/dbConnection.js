const mongose = require("mongoose");
const connectDB = async () => {
  try {
    const conn = await mongose.connect(process.env.CONNECTION_STRING);  
    console.log(`MongoDB connected: ${conn.connection.host}`,
        conn.connection.host,
        conn.connection.name);

  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;