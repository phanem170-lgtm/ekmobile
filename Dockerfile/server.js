const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const app = express();
const port = 3000;
app.use(express.json()); 
app.use(express.static(path.join(__dirname, '/')));
const dbURI = 'mongodb+srv://anhkhoa2502:!23456@mongodb.72b32ze.mongodb.net/EKMobile?appName=MongoDB';
mongoose.connect(dbURI)
    .then(() => console.log(" 1. Kết nối Database MongoDB Atlas THÀNH CÔNG!"))
    .catch(err => console.error(" Lỗi kết nối:", err));
const studentSchema = new mongoose.Schema({ name: String, mssv: String });
const Student = mongoose.model('Student', studentSchema);
async function initData() {
    try {
        const count = await Student.countDocuments();
        if (count === 0) {
            await Student.insertMany([
                { name: "Phan Tuấn Em", mssv: "2474802010094" },
                { name: "Lê Anh Khoa", mssv: "2474802010192" }
            ]);
            console.log(" 2. Đã khởi tạo thông tin nhóm lên Cloud!");
        }
    } catch (err) { console.error("Lỗi khởi tạo:", err); }
}
initData();
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
app.listen(port, () => {
    console.log(` Web Server đang chạy tại http://localhost:${port}`);
});