const express = require('express');
const router = express.Router();
const MenuItem = require('./../models/MenuItem');

// POST route to add a menu
router.post('/', async (req, res)=>{
    try{
        const data = req.body;
        const newMenuItem = new MenuItem(data);
        const response = await newMenuItem.save();
        console.log('Menu added successfully!');
        res.status(200).json(response);
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
})

// GET method to get the menu
router.get('/', async (req, res)=>{
    try{
        const data = await MenuItem.find();
        console.log('Data fetched!');
        res.status(200).json(data);
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
})

router.get('/:taste', async (req, res)=>{
    try{
        const taste = req.params.taste;
        if(taste == 'sweet' || taste == 'sour' || taste == 'spicy'){
            const response = await MenuItem.find({taste: taste});
            console.log('Response Fetched!');
            res.status(200).json(response);
        } else {
            res.status(500).json({error: 'Invalid taste entered'});
        }
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
})

module.exports = router;