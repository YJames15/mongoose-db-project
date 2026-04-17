const mongoose = require("mongoose");

// 定义供应商 Schema（和作业示例完全一致）
const supplySchema = new mongoose.Schema({
  price: {
    type: Number,
  },
  date: {
    type: Date,
  },
  supplierId: {
    type: mongoose.Schema.Types.ObjectId, // ObjectId 类型
    ref: "Suppliers" // 关联 Suppliers 集合
  }
});

// 导出 Model（第三个参数指定集合名，避免 Mongoose 自动复数化）
module.exports = mongoose.model("Suppliers", supplySchema, "Suppliers");