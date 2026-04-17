// 引入数据库连接函数（路径和作业示例一致）
const connectDb = require("./dbConnection");
// 引入产品模型（路径和作业示例一致）
const Product = require("./models/productModel");

// 异步函数：查询 product 集合数据
async function getProducts() {
    try {
        // 查询所有产品数据（作业示例核心逻辑）
        const prod = await Product.find();
        // 打印结果（和作业示例的 console.log 格式一致）
        console.log(`get: ${prod}`);
    } catch (err) {
        // 捕获查询错误
        console.error("Failed to get products: ", err);
    }
}

// 执行流程：先连接数据库，再查询数据
connectDb(); // 连接数据库
getProducts(); // 调用查询函数