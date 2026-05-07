// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// مصفوفة بـ 20 فاتورة متنوعة للتجربة الشاملة
let receipts = [
    { id: "INV-1001", customerName: "محمد ", phone: "01099887766", device: "Samsung Note 20", issue: "كسر في الشاشة", tech: "عمر", receiveDate: "2024-05-01", deliveryDue: "2024-05-05", status: "قيد الإصلاح", urgent: true, tags: ["عاجل"] },
    { id: "INV-1002", customerName: "ليلى ", phone: "01255443322", device: "iPhone 14 Pro", issue: "تغيير بطارية", tech: "إبراهيم", receiveDate: "2024-05-02", deliveryDue: "2024-05-02", status: "جاهز", urgent: false, tags: [] },
    { id: "INV-1003", customerName: "ياسين ", phone: "01122334455", device: "Oppo A54", issue: "سوكيت شحن", tech: "عمر", receiveDate: "2024-05-03", deliveryDue: "2024-05-04", status: "قيد الانتظار", urgent: false, tags: ["إتصال أولا"] },
    { id: "INV-1004", customerName: "سارة ", phone: "01511223344", device: "Huawei Nova 9", issue: "باغة شاشة", tech: "إبراهيم", receiveDate: "2024-05-01", deliveryDue: "2024-05-03", status: "تم التسليم", urgent: false, deliveredDate: "2024-05-03", tags: [] },
    { id: "INV-1005", customerName: "كريم ", phone: "01044556677", device: "Xiaomi Poco X3", issue: "فصل باور", tech: "عمر", receiveDate: "2024-05-04", deliveryDue: "2024-05-06", status: "", urgent: true, tags: ["عاجل"] },
    { id: "INV-1006", customerName: "منى ", phone: "01233445566", device: "iPhone 11", issue: "سماعة داخلية", tech: "إبراهيم", receiveDate: "2024-05-02", deliveryDue: "2024-05-02", status: "تم التسليم", urgent: false, deliveredDate: "2024-05-02", tags: [] },
    { id: "INV-1007", customerName: "هاني ", phone: "01188990011", device: "Realme 8", issue: "كاميرا خلفية", tech: "عمر", receiveDate: "2024-05-05", deliveryDue: "2024-05-07", status: "قيد الانتظار", urgent: false, tags: [] },
    { id: "INV-1008", customerName: "ياسر ", phone: "01011229988", device: "iPad Air 4", issue: "تغيير تاتش", tech: "إبراهيم", receiveDate: "2024-05-01", deliveryDue: "2024-05-04", status: "قيد الإصلاح", urgent: true, tags: ["عاجل"] },
    { id: "INV-1009", customerName: "نور ", phone: "01599884433", device: "Samsung A52", issue: "بصمة", tech: "عمر", receiveDate: "2024-05-03", deliveryDue: "2024-05-03", status: "جاهز", urgent: false, tags: [] },
    { id: "INV-1010", customerName: "علا ", phone: "01277665544", device: "iPhone 13", issue: "ظهر زجاجي", tech: "إبراهيم", receiveDate: "2024-05-04", deliveryDue: "2024-05-05", status: "قيد الإصلاح", urgent: false, tags: ["إتصال أولا"] },
    { id: "INV-1011", customerName: "خالد ", phone: "01066554433", device: "Sony Xperia 5", issue: "أزرار الصوت", tech: "عمر", receiveDate: "2024-05-05", deliveryDue: "2024-05-06", status: "قيد الانتظار", urgent: false, tags: [] },
    { id: "INV-1012", customerName: " عز الدين", phone: "01144332211", device: "iPhone 12 Mini", issue: "تغيير مايك", tech: "إبراهيم", receiveDate: "2024-05-02", deliveryDue: "2024-05-02", status: "تم التسليم", urgent: false, deliveredDate: "2024-05-02", tags: [] },
    { id: "INV-1013", customerName: "مصطفى ", phone: "01211009988", device: "Google Pixel 6", issue: "شاشة خضراء", tech: "عمر", receiveDate: "2024-05-06", deliveryDue: "2024-05-08", status: "قيد الإصلاح", urgent: true, tags: ["عاجل"] },
    { id: "INV-1014", customerName: "أمل ", phone: "01522334455", device: "Honor 50", issue: "واي فاي", tech: "إبراهيم", receiveDate: "2024-05-04", deliveryDue: "2024-05-04", status: "مرفوض", urgent: false, tags: [] },
    { id: "INV-1015", customerName: "تامر ", phone: "01055664422", device: "Samsung Tab S7", issue: "قلم لا يشحن", tech: "عمر", receiveDate: "2024-05-03", deliveryDue: "2024-05-05", status: "جاهز", urgent: false, tags: [] },
    { id: "INV-1016", customerName: "أنغام ", phone: "01200991122", device: "iPhone X", issue: "Face ID", tech: "إبراهيم", receiveDate: "2024-05-01", deliveryDue: "2024-05-04", status: "قيد الإصلاح", urgent: false, tags: ["إتصال أولا"] },
    { id: "INV-1017", customerName: "عمرو ", phone: "01133225544", device: "Nokia G50", issue: "بيت خط", tech: "عمر", receiveDate: "2024-05-07", deliveryDue: "2024-05-07", status: "جاهز", urgent: true, tags: ["عاجل"] },
    { id: "INV-1018", customerName: "إليسا ", phone: "01577889900", device: "iPhone 15", issue: "خدوش فريم", tech: "إبراهيم", receiveDate: "2024-05-05", deliveryDue: "2024-05-06", status: "قيد الانتظار", urgent: false, tags: [] },
    { id: "INV-1019", customerName: "باسم ", phone: "01011554488", device: "Motorola Edge", issue: "سخونة معالجة", tech: "عمر", receiveDate: "2024-05-06", deliveryDue: "2024-05-10", status: "قيد الإصلاح", urgent: false, tags: [] },
    { id: "INV-1020", customerName: "ياسمين ", phone: "01222331144", device: "iPhone 14 Pro Max", issue: "تغيير كاميرا", tech: "إبراهيم", receiveDate: "2024-05-07", deliveryDue: "2024-05-08", status: "قيد الانتظار", urgent: true, tags: ["عاجل"] }
   , { id: "INV-1021", customerName: "ياسين ", phone: "01222331145", device: "iPhone 14 Pro ", issue: "تغيير كاميرا", tech: "إبراهيم", receiveDate: "2024-05-07", deliveryDue: "2024-05-08", status: "قيد الانتظار", urgent: true, tags: ["عاجل"] }
   , { id: "INV-1022", customerName: "يسين ", phone: "01222331146", device: "iPhone 14 Pro ", issue: "تغيير كاميرا", tech: "إبراهيم", receiveDate: "2024-05-07", deliveryDue: "2024-05-08", status: "قيد الانتظار", urgent: true, tags: ["عاجل"] }
];

app.get('/api/receipts', (req, res) => {
    res.json(receipts);
});

app.listen(PORT, () => {
    console.log(` Server is running on http://localhost:${PORT}`);
});

