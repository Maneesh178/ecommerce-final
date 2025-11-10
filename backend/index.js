
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { MongoClient, ObjectId } = require('mongodb');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || null;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

let db = null;
let Users = null;
let Products = null;

const SEED_PRODUCTS = [
  { _id: '1', title: 'Classic Sneakers', price: 59.99, desc: 'Comfortable everyday sneakers', image: '/assets/sneakers.jpg', stock: 12 },
  { _id: '2', title: 'Denim Jacket', price: 89.99, desc: 'Stylish denim jacket', image: '/assets/jacket.jpg', stock: 7 },
  { _id: '3', title: 'Running Shorts', price: 29.99, desc: 'Lightweight running shorts', image: '/assets/shorts.jpg', stock: 20 },
];

async function connectDB(){
  if (!MONGO_URI) return seedInMemory();
  try{
    const client = new MongoClient(MONGO_URI);
    await client.connect();
    db = client.db();
    Users = db.collection('users');
    Products = db.collection('products');
    // seed products if empty
    const count = await Products.countDocuments();
    if (count === 0){
      const docs = SEED_PRODUCTS.map(p => ({...p, createdAt: new Date()}));
      await Products.insertMany(docs);
      console.log('Seeded products in MongoDB');
    }
    // seed admin if no users
    const ucount = await Users.countDocuments();
    if (ucount === 0){
      const hash = await bcrypt.hash('adminpass',10);
      await Users.insertOne({name:'Admin', email:'admin@admin.com', password: hash, role:'admin', cart:[], purchases:[], avatar:''});
      console.log('Seeded admin user (admin@admin.com / adminpass)');
    }
    console.log('Connected to MongoDB');
  }catch(err){
    console.error('DB connect err', err.message);
    seedInMemory();
  }
}

function seedInMemory(){
  // fallback: no persistence. Products and users kept in memory.
  Products = null;
  Users = null;
  console.log('Running with in-memory fallback. No MongoDB connected.');
}

connectDB();

// helper: auth middleware
function authMiddleware(req, res, next){
  const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
  if (!token) return res.status(401).json({error:'token_missing'});
  try{
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.id;
    next();
  }catch(err){
    return res.status(401).json({error:'token_invalid'});
  }
}

async function getUserById(id){
  if (!Users) return null;
  return await Users.findOne({_id: new ObjectId(id)});
}

function roleMiddleware(role){
  return async (req,res,next)=>{
    if (!req.userId) return res.status(401).json({error:'unauth'});
    const user = await getUserById(req.userId);
    if (!user) return res.status(401).json({error:'unauth'});
    if (user.role !== role) return res.status(403).json({error:'forbidden'});
    req.user = user;
    next();
  }
}

// Simple localized messages (en, hi, es)
const MESSAGES = {
  en: {
    REGISTER_SUCCESS: 'Registration successful',
    LOGIN_SUCCESS: 'Login successful',
    ADDED_TO_CART: 'Added to cart',
    PURCHASE_SUCCESS: 'Purchase successful',
    PRODUCT_CREATED: 'Product created',
    PRODUCT_UPDATED: 'Product updated',
    PRODUCT_DELETED: 'Product deleted'
  },
  hi: {
    REGISTER_SUCCESS: 'पंजीकरण सफल',
    LOGIN_SUCCESS: 'लॉगिन सफल',
    ADDED_TO_CART: 'कार्ट में जोड़ा गया',
    PURCHASE_SUCCESS: 'खरीदारी सफल',
    PRODUCT_CREATED: 'उत्पाद बनाया गया',
    PRODUCT_UPDATED: 'उत्पाद अपडेट किया गया',
    PRODUCT_DELETED: 'उत्पाद हटाया गया'
  },
  es: {
    REGISTER_SUCCESS: 'Registro exitoso',
    LOGIN_SUCCESS: 'Inicio de sesión exitoso',
    ADDED_TO_CART: 'Agregado al carrito',
    PURCHASE_SUCCESS: 'Compra exitosa',
    PRODUCT_CREATED: 'Producto creado',
    PRODUCT_UPDATED: 'Producto actualizado',
    PRODUCT_DELETED: 'Producto eliminado'
  }
};

function getLang(req){
  const l = req.headers['x-lang'] || req.query.lang || 'en';
  return ['en','hi','es'].includes(l)? l : 'en';
}

// Auth
app.post('/api/auth/register', async (req,res)=>{
  const {name,email,password} = req.body;
  const lang = getLang(req);
  if (!email || !password) return res.status(400).json({error:'missing_fields'});
  try{
    if (Users){
      const existing = await Users.findOne({email});
      if (existing) return res.status(400).json({error:'exists'});
      const hash = await bcrypt.hash(password, 10);
      const user = {name, email, password: hash, cart: [], purchases: [], avatar:'', role:'user'};
      const result = await Users.insertOne(user);
      const id = result.insertedId.toString();
      const token = jwt.sign({id}, JWT_SECRET, {expiresIn:'7d'});
      return res.json({message: MESSAGES[lang].REGISTER_SUCCESS, token, user: {id, name, email, role:'user'}});
    }else{
      // in-memory fallback, return token but no persistence
      return res.json({message: MESSAGES[lang].REGISTER_SUCCESS, token: 'devtoken', user:{id:'guest', name, email, role:'user'}});
    }
  }catch(err){
    return res.status(500).json({error: err.message});
  }
});

app.post('/api/auth/login', async (req,res)=>{
  const {email,password} = req.body;
  const lang = getLang(req);
  try{
    if (Users){
      const user = await Users.findOne({email});
      if (!user) return res.status(400).json({error:'no_user'});
      const ok = await bcrypt.compare(password, user.password);
      if (!ok) return res.status(400).json({error:'invalid_credentials'});
      const token = jwt.sign({id: user._id.toString()}, JWT_SECRET, {expiresIn:'7d'});
      return res.json({message: MESSAGES[lang].LOGIN_SUCCESS, token, user: {id: user._id.toString(), name: user.name, email: user.email, role: user.role || 'user', avatar: user.avatar || ''}});
    }else{
      return res.json({message: MESSAGES[lang].LOGIN_SUCCESS, token:'devtoken', user:{id:'guest', name:'Guest', email, role:'admin', avatar:''}});
    }
  }catch(err){
    return res.status(500).json({error: err.message});
  }
});

// Products
app.get('/api/products', async (req,res)=>{
  if (Products){
    const items = await Products.find({}).toArray();
    return res.json(items.map(i=> ({...i, _id: i._id.toString()})));
  }
  return res.json(SEED_PRODUCTS);
});

app.get('/api/products/:id', async (req,res)=>{
  const id = req.params.id;
  if (Products){
    try{
      const item = await Products.findOne({_id: new ObjectId(id)});
      if (!item) return res.status(404).json({error:'not_found'});
      item._id = item._id.toString();
      return res.json(item);
    }catch(err){
      return res.status(500).json({error: err.message});
    }
  }
  const item = SEED_PRODUCTS.find(p=>p._id===id);
  if (!item) return res.status(404).json({error:'not_found'});
  return res.json(item);
});

// Admin Product CRUD (protected, admin only)
app.post('/api/admin/products', authMiddleware, roleMiddleware('admin'), async (req,res)=>{
  const lang = getLang(req);
  const data = req.body;
  if (!Products) return res.status(400).json({error:'no_db'});
  try{
    const result = await Products.insertOne({...data, createdAt: new Date()});
    return res.json({message: MESSAGES[lang].PRODUCT_CREATED, id: result.insertedId.toString()});
  }catch(err){ return res.status(500).json({error: err.message}); }
});

app.put('/api/admin/products/:id', authMiddleware, roleMiddleware('admin'), async (req,res)=>{
  const lang = getLang(req);
  const id = req.params.id;
  const data = req.body;
  if (!Products) return res.status(400).json({error:'no_db'});
  try{
    await Products.updateOne({_id: new ObjectId(id)}, {$set: data});
    return res.json({message: MESSAGES[lang].PRODUCT_UPDATED});
  }catch(err){ return res.status(500).json({error: err.message}); }
});

app.delete('/api/admin/products/:id', authMiddleware, roleMiddleware('admin'), async (req,res)=>{
  const lang = getLang(req);
  const id = req.params.id;
  if (!Products) return res.status(400).json({error:'no_db'});
  try{
    await Products.deleteOne({_id: new ObjectId(id)});
    return res.json({message: MESSAGES[lang].PRODUCT_DELETED});
  }catch(err){ return res.status(500).json({error: err.message}); }
});

// Save cart for logged in user
app.post('/api/cart/save', authMiddleware, async (req,res)=>{
  const {cart} = req.body;
  const lang = getLang(req);
  if (!Users) return res.json({message: MESSAGES[lang].ADDED_TO_CART});
  try{
    await Users.updateOne({_id: new ObjectId(req.userId)}, {$set: {cart}});
    return res.json({message: MESSAGES[lang].ADDED_TO_CART});
  }catch(err){
    return res.status(500).json({error: err.message});
  }
});

// Get user data (profile, cart, purchases)
app.get('/api/me', authMiddleware, async (req,res)=>{
  if (!Users) return res.json({user:{id:'guest', name:'Guest'}, cart: [], purchases: [], role:'admin'});
  const user = await Users.findOne({_id: new ObjectId(req.userId)});
  if (!user) return res.status(404).json({error:'no_user'});
  user._id = user._id.toString();
  return res.json({user:{id:user._id, name:user.name, email:user.email, avatar:user.avatar||'', role: user.role||'user'}, cart: user.cart||[], purchases: user.purchases||[]});
});

// Buy now / checkout (records purchase)
app.post('/api/checkout', authMiddleware, async (req,res)=>{
  const {item} = req.body;
  const lang = getLang(req);
  if (!Users) return res.status(400).json({error:'no_user'});
  try{
    const purchase = {...item, purchasedAt: new Date()};
    await Users.updateOne({_id: new ObjectId(req.userId)}, {$push: {purchases: purchase}, $pull: {cart: { _id: item._id }}});
    return res.json({message: MESSAGES[lang].PURCHASE_SUCCESS, purchase});
  }catch(err){
    return res.status(500).json({error: err.message});
  }
});

app.get('/api/health', (req,res)=> res.json({ok:true, time: new Date()}));

app.listen(PORT, ()=> console.log('Server listening on', PORT));
