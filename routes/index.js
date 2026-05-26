var express = require("express");
var router = express.Router();


router.use(require("./auth.routes"))

module.exports = router;