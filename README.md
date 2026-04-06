 Library Management System (TypeScript OOP)

مشروع تعليمي بسيط يحاكي نظام إدارة مكتبة إلكترونية باستخدام **TypeScript** وتطبيق مفاهيم البرمجة غرضية التوجه (OOP) بدون أي مكتبات خارجية.

--------------------------------------------------------------------------

 المميزات

- عرض الكتب على شكل بطاقات
- البحث حسب اسم الكتاب أو المؤلف
- فلترة حسب الفئة (Category)
- تغيير حالة توفر الكتاب (Available / Not Available)

---

##مفاهيم OOP المستخدمة

 ✅ التغليف (Encapsulation)
- استخدام الخصائص الخاصة `#private`

✅ الوراثة (Inheritance)
- `ReferenceBook` يرث من `Book`

 ✅ تعدد الأشكال (Polymorphism)
- إعادة تعريف `displayInfo()`

 ✅ التجريد (Abstraction)
- استخدام getters بدلاً من الوصول المباشر للبيانات

---

 🏗️ هيكل المشروع
/library-system
├── index.html
├── style.css
├── app.ts
└── app.js (بعد التحويل)