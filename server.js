const express = require('express');
const app = express();
const db = require('./db');
require('dotenv').config();

const bodyParser = require('body-parser');
app.use(bodyParser.json());
const PORT = process.env.PORT || 3000;

const Person = require('./models/Person');
const MenuItem = require('./models/MenuItem');

app.get('/', (req, res) => {
  res.send('Welcome to my Hotel');
})

// Import the router files
const personRoutes = require('./routes/personRoutes');
const menuItemRoutes = require('./routes/menuItemRoutes');

// Use the routers
app.use('/person', personRoutes);
app.use('/menu', menuItemRoutes);

// // PUT route for Menu API
// app.put('/menu/:id', async (req, res)=> {
//     try{
//         const menuId = req.params.id;
//         const updatedData = req.body;
//         const response = await MenuItem.findByIdAndUpdate(
//             menuId,
//             updatedData,
//             {
//                 new: true,
//                 runValidators: true
//             }
//         );
//         if(!response){
//             return res.status(404).json({error: 'Menu item not found'});
//         }
//         console.log('Menu updated successfully'),
//         res.status(200).json(response);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error: 'Internal Server Error'});
//     }
// })

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})