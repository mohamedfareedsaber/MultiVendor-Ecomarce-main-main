const Product = require("../models/productModel");
const Category = require("../models/categoryModel"); 
const CustomerOrder = require("../models/customerOrder");
const Wishlist = require("../models/wishlistModel"); 
const Cart = require("../models/cardModel"); 
const jwt = require("jsonwebtoken"); // مهم جداً للتحقق الاحتياطي

const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const cleanText = (text = "") => String(text).replace(/[<>]/g, "").trim();

// مصفوفة الموديلات البديلة للاعتماد عليها في حالة الضغط
const MODELS = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.5-flash-8b"];

// دالة المحاولة التلقائية لتفادي خطأ 503 عند الضغط العالي
const generateContentWithRetry = async (payload, retries = 3, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      payload.model = MODELS[i % MODELS.length];
      return await ai.models.generateContent(payload);
    } catch (error) {
      const isUnavailable = error.status === 503 || String(error.message).includes("503");
      if (isUnavailable && i < retries - 1) {
        console.warn(`Gemini busy (503). Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2;
        continue;
      }
      throw error;
    }
  }
};

// =========================================================
// الدوال التنفيذية لقاعدة البيانات (Database Functions)
// =========================================================
const dbFunctions = {
  searchProducts: async ({ keyword, category, brand, minPrice, maxPrice, rating, minRating, color, size, inStockOnly }) => {
    let query = {};
    
    if (keyword) query.name = { $regex: keyword, $options: "i" };
    if (category) query.category = { $regex: category, $options: "i" };
    if (brand) query.brand = { $regex: brand, $options: "i" };
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (rating) {
      query.rating = Number(rating);
    } else if (minRating) {
      query.rating = { $gte: Number(minRating) };
    }

    if (color) query["stock.colorName"] = { $regex: color, $options: "i" };
    if (size) query["stock.sizes.size"] = { $regex: `^${size}$`, $options: "i" };
    if (inStockOnly) query["stock.sizes.quantity"] = { $gt: 0 };

    const products = await Product.find(query).sort({ rating: -1, createdAt: -1 }).limit(10).lean();
    return { products };
  },

  getProductDetails: async ({ productId, slug }) => {
    let query = {};
    if (productId) query._id = productId;
    if (slug) query.slug = slug;

    const product = await Product.findOne(query).lean();
    return { product: product || "المنتج غير موجود حالياً." };
  },

  getAllCategories: async () => {
    const categories = await Category.find({}).lean();
    return { categories };
  },

  getCustomerOrders: async ({ userId, invoiceNumber }) => {
    if (!userId) return { error: "AUTH_REQUIRED" };
    
    let query = { customerId: userId };
    if (invoiceNumber) query.invoiceNumber = invoiceNumber;

    const orders = await CustomerOrder.find(query).sort({ createdAt: -1 }).lean();
    return { orders };
  },

  getCartDetails: async ({ userId }) => {
    if (!userId) return { error: "AUTH_REQUIRED" };
    const cart = await Cart.findOne({ userId }).lean();
    return { items: cart?.items || [], totalItems: cart?.items?.length || 0 };
  },

  getWishlistDetails: async ({ userId }) => {
    if (!userId) return { error: "AUTH_REQUIRED" };
    const wishlist = await Wishlist.find({ userId }).lean();
    return { wishlist, totalItems: wishlist.length };
  }
};

// =========================================================
// الـ Main Controller (aiAssistant)
// =========================================================
exports.aiAssistant = async (req, res) => {
  try {
    const message = cleanText(req.body?.message || "");
    if (!message) return res.status(400).json({ success: false, message: "Message is required" });

    // 1. قراءة المستخدم المحقون من الـ Middleware أولاً
    let user = req.aiUser || req.user || req.customer; 
    
    // 2. خطة الإنقاذ: إذا لم يتعرف الميدل وير على التوكن، نقوم بفكه هنا يدوياً مباشرةً من الـ Headers
    if (!user && req.headers.authorization) {
      try {
        const authHeader = req.headers.authorization;
        if (authHeader.startsWith("Bearer ")) {
          const token = authHeader.split(" ")[1];
          if (token && token !== "null" && token !== "undefined") {
            // التحقق من كافة أسماء مفاتيح التشفير المحتملة في ملف الـ .env لديك
            const secret = process.env.SECRET || process.env.JWT_SECRET || process.env.TOKEN_SECRET;
            const decoded = jwt.verify(token, secret);
            
            // صياغة كائن العميل طبقاً لمعايير قاعدة البيانات ومخرجات الـ Login لديك
            user = {
              id: decoded.id || decoded._id || decoded.userId || decoded.customerId,
              name: decoded.name || decoded.userInfo?.name || "عميل مسجل",
              email: decoded.email || decoded.userInfo?.email
            };
            console.log("AI Controller: الاحتياطي نجح! تم التعرف على العميل يدوياً:", user.name);
          }
        }
      } catch (jwtError) {
        console.error("AI Controller Auth Backup Failed:", jwtError.message);
      }
    }

    const userId = user ? user.id : null;

    // صياغة تعليمات صارمة تمنع التأليف تماماً وتجبره على لغة محددة
    const systemInstruction = `أنت "مساعد المتجر الذكي الشامل"، خبير مبيعات ودعم فني للمتجر الإلكتروني.
تخدم نوعين من المستخدمين: الزوار العاديين، والأعضاء المسجلين.

قواعد صارمة لا تنازل عنها:
1. التزم بالبيانات الراجعة من الدوال (Tools) التزاماً تاماً. إذا كانت النتيجة فارغة، قل لا يوجد بوضوح ولا تخترع أو تؤلف منتجات، أسعار، أقسام، أو أوردرات من خيالك نهائياً!
2. أجب دائماً بالعامية المصرية الودودة والمهذبة والمرحة جداً (مثال: يا فندم، من عينيا، أهلاً بك يا باشا).
3. عند عرض الأوردرات أو السلة أو المفضلة، اعرض تفاصيل الأسعار والمنتجات والحالة بطريقة منسقة مستخدماً الرموز التعبيرية (Emoji).

بيانات الحساب الحالي الممررة من السيستم (معلومات مقدسة):
- حالة تسجيل الدخول الحالية: ${user ? "تم تسجيل الدخول بنجاح وحسابه نشط" : "زائر غير مسجل (ضيف)"}
- اسم العميل الحالي: ${user ? user.name : "زائر"}
- معرف العميل في قاعدة البيانات (ID): ${userId || "لا يوجد"}`;

    const tools = [{
      functionDeclarations: [
        {
          name: "searchProducts",
          description: "البحث المتقدم عن المنتجات وفلترتها حسب الاسم، القسم، البراند، السعر، التقييم الدقيق، اللون، المقاس، والتوفر في المخزن.",
          parameters: {
            type: "OBJECT",
            properties: {
              keyword: { type: "STRING", description: "اسم المنتج أو نوعه" },
              category: { type: "STRING", description: "اسم القسم" },
              brand: { type: "STRING", description: "الماركة أو البراند" },
              minPrice: { type: "NUMBER", description: "الحد الأدنى للسعر" },
              maxPrice: { type: "NUMBER", description: "الحد الأقصى للسعر" },
              rating: { type: "NUMBER", description: "التقييم المحدد بالضبط" },
              minRating: { type: "NUMBER", description: "الحد الأدنى للتقييم" },
              color: { type: "STRING", description: "اللون المطلوب" },
              size: { type: "STRING", description: "المقاس المطلوب" },
              inStockOnly: { type: "BOOLEAN", description: "تمرير true إذا طلب العميل منتجات متوفرة فقط" }
            }
          }
        },
        {
          name: "getProductDetails",
          description: "جلب تفاصيل منتج محدد بالكامل عن طريق الـ ID أو الـ slug الخاص به.",
          parameters: {
            type: "OBJECT",
            properties: {
              productId: { type: "STRING", description: "معرف المنتج (ObjectId)" },
              slug: { type: "STRING", description: "الرابط الفريد للمنتج" }
            }
          }
        },
        {
          name: "getAllCategories",
          description: "جلب قائمة بجميع أقسام المتجر المتاحة.",
        },
        {
          name: "getCustomerOrders",
          description: "جلب الطلبات والأوردرات وحالة التوصيل والدفع للعميل المسجل الحالي.",
          parameters: {
            type: "OBJECT",
            properties: {
              invoiceNumber: { type: "STRING", description: "رقم الفاتورة لتتبع أوردر معين" }
            }
          }
        },
        {
          name: "getCartDetails",
          description: "عرض المنتجات الموجودة داخل سلة المشتريات للعميل المسجل الحالي.",
        },
        {
          name: "getWishlistDetails",
          description: "عرض المنتجات التي أضافها العميل لقائمة المفضلة الخاصة به.",
        }
      ]
    }];

    // 3. تحليل الاستفسار الأولي
    let response = await generateContentWithRetry({
      model: MODELS[0],
      contents: message,
      config: {
        systemInstruction: systemInstruction,
        tools: tools,
      }
    });

    const functionCalls = response.functionCalls;

    // 4. إذا قرر البوت استخدام أداة لجلب بيانات حقيقية من الداتابيز
    if (functionCalls && functionCalls.length > 0) {
      const functionCall = functionCalls[0];
      const functionName = functionCall.name;
      const args = functionCall.args || {};
      
      // حقن الـ userId يدوياً لحماية وتأمين طلبات البيانات الشخصية
      if (["getCustomerOrders", "getCartDetails", "getWishlistDetails"].includes(functionName)) {
        if (!userId) {
          return res.json({
            success: true,
            source: "custom-auth-gate",
            reply: "أهلاً بك يا فندم! عشان أقدر أساعدك وأعرض لك تفاصيل طلباتك، سلتك، أو مفضلتك الخاصة، من فضلك سجل دخول أولاً لحسابك في المتجر، وهكون جاهز فوراً لمتابعة كل حاجة معاك! 😊",
          });
        }
        args.userId = userId;
      }

      let functionResult = {};
      if (functionName === "searchProducts") functionResult = await dbFunctions.searchProducts(args);
      else if (functionName === "getProductDetails") functionResult = await dbFunctions.getProductDetails(args);
      else if (functionName === "getAllCategories") functionResult = await dbFunctions.getAllCategories();
      else if (functionName === "getCustomerOrders") functionResult = await dbFunctions.getCustomerOrders(args);
      else if (functionName === "getCartDetails") functionResult = await dbFunctions.getCartDetails(args);
      else if (functionName === "getWishlistDetails") functionResult = await dbFunctions.getWishlistDetails(args);

      // صياغة الرد النهائي مع تنظيف المخرجات وتحويلها لـ JSON مسطح ليفهمه البوت بدقة وبدون تخريف
      const finalResponse = await generateContentWithRetry({
        model: MODELS[0],
        contents: [
          { role: "user", parts: [{ text: message }] },
          { role: "model", parts: [{ functionCall: functionCall }] },
          {
            role: "user",
            parts: [{
              functionResponse: {
                name: functionName,
                response: JSON.parse(JSON.stringify(functionResult))
              }
            }]
          }
        ],
        config: { systemInstruction: systemInstruction }
      });

      return res.json({
        success: true,
        source: "gemini-database-full",
        reply: finalResponse.text,
      });
    }

    // الرد العام في حال لم يستدعِ أي دالة
    return res.json({
      success: true,
      source: "gemini-general",
      reply: response.text,
    });

  } catch (error) {
    console.error("GEMINI ASSISTANT ERROR =>", error);
    return res.status(500).json({
      success: false,
      message: "AI Server Error",
      error: error.message,
    });
  }
};