const express = require('express');
const Item = require('../controller/itemcontroller');
const router = express.Router();

router.post('/item/addItem',Item.addItem)
router.post('/item/updateItem/:id',Item.updateItem)
router.get('/item/viewItem/:id',Item.viewItem)
router.get('/item/viewAllItem',Item.viewAllItem)
router.delete('/item/deleteItem/:id',Item.deleteItem)
module.exports = router;