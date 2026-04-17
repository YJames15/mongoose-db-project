const mongoose = require("mongoose");

// 替换为你的 MongoDB 连接地址（比如你之前的：mongodb://User:User@isit.my.to:27017/CmpWrld）
const MONGODB_URI = "mongodb://User:User@isit.my.to:27017/CmpWrld2";

// 连接函数（异步，返回 Promise）
const connectDb = async () => {
  try {
    // 打印连接字符串（作业示例中有该逻辑）
    console.log(MONGODB_URI);

    // 连接数据库（添加兼容配置，避免警告）
    const connect = await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    // 打印连接成功信息
    console.log("Database connected: ", connect.connection.host, connect.connection.name);
  } catch (err) {
    // 捕获错误并退出进程
    console.error("Database connection error: ", err);
    process.exit(1);
  }
};

// 导出连接函数（供 index.js 调用）
module.exports = connectDb;