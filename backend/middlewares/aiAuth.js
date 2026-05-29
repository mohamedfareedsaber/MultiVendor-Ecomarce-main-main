const jwt = require("jsonwebtoken");
const Customer = require("../models/customerModel");

const extractToken = (req) => {
  const authHeader = req.headers.authorization || "";

  if (authHeader.startsWith("Bearer ")) {
    return authHeader.split(" ")[1];
  }

  return (
    req.cookies?.customerToken ||
    req.cookies?.accessToken ||
    req.cookies?.token ||
    null
  );
};

module.exports = async (req, res, next) => {
  try {
    req.aiUser = null; // التصفير الافتراضي للأمان

    const token = extractToken(req);
    if (!token || token === "null" || token === "undefined") {
      console.log("⚠️ AI Auth Notice: No valid token found in request headers or cookies.");
      return next();
    }

    // تأمين جلب المفتاح السري المطبق بالفعل في نظام المتجر الأساسي لقراءة التوكن
    const secret = process.env.SECRET 

    if (!secret) {
      console.error("❌ AI Auth Error: JWT SECRET/SECRET is completely missing from environment variables!");
      return next();
    }

    let decoded;
    try {
      decoded = jwt.verify(token, secret);
    } catch (error) {
      console.log("❌ AI Auth Error: jwt.verify failed. Reason =>", error.message);
      return next();
    }

    // استخراج المعرف (ID) بدقة بالغة بناءً على هيكلة الـ Payload الخاص بـ customer_login
    // التحقق أولاً من وجود userInfo المتوقع والمستخرج في التوكن الأساسي للموقع
    const userId = 
      decoded.userInfo?.id || 
      decoded.userInfo?._id || 
      decoded.id || 
      decoded._id || 
      decoded.userId || 
      decoded.customerId;

    if (!userId) {
      console.log("❌ AI Auth Error: Token decoded, but failed to find user ID inside payload layout. Decoded keys:", Object.keys(decoded));
      return next();
    }

    // جلب بيانات العميل من الداتابيز بالتوافق مع موديل الـ Customer الخاص بك
    const user = await Customer.findById(userId)
      .select("_id name email status role")
      .lean();

    if (!user) {
      console.log(`⚠️ AI Auth Notice: No database record found matching user ID: ${userId}`);
      return next();
    }

    if (user.status === "blocked") {
      console.log(`⚠️ AI Auth Notice: Login rejected. User [${user.name}] is currently blocked.`);
      return next();
    }

    // حقن الكائن النظيف والمطهر بنجاح ليعتمده الـ الـ Controller
    req.aiUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role || "customer"
    };

    console.log(`🎉 AI Auth Success! Verified user [${req.aiUser.name}] is now fully attached.`);
    return next();

  } catch (error) {
    console.error("🚨 AI AUTH MIDDLEWARE CRITICAL EXCEPTION:", error.message);
    req.aiUser = null;
    return next();
  }
};