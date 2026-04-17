const mongoose = require("mongoose");

// 定义产品 Schema（和作业示例完全一致）
const productSchema = new mongoose.Schema({
  id: {
    type: mongoose.Schema.Types.ObjectId,
  },
  name: {
    type: String,
    required: [true, "Please add the user name address"], // 必填+自定义提示
  },
  description: {
    type: String,
  },
  stock: {
    type: Number,
  },
  tags: {
    type: [String], // 字符串数组
  },
  suppliers: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Suppliers" // 关联供应商集合
  }
});

// 导出 Model（指定集合名为 Products，和作业示例一致）
module.exports = mongoose.model("Products", productSchema, "Products");