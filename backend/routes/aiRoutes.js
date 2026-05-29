const router = require("express").Router();
const { aiAssistant } = require("../controllers/aiController");
const aiAuth = require("../middlewares/aiAuth");


router.post("/assistant", aiAuth, aiAssistant);

module.exports = router;