const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'change-me-before-publishing';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, '..', 'uploads');
const META_FILE = path.join(DATA_DIR, 'artworks.json');
fs.mkdirSync(DATA_DIR, {recursive:true}); fs.mkdirSync(UPLOAD_DIR, {recursive:true});
app.use(express.json({limit:'100kb'}));
function readArt(){try{return JSON.parse(fs.readFileSync(META_FILE,'utf8'))}catch{return []}}
function saveArt(items){fs.writeFileSync(META_FILE,JSON.stringify(items,null,2))}
app.use('/uploads', express.static(UPLOAD_DIR));
app.get('/api/artworks',(req,res)=>res.json(readArt().sort((a,b)=>b.createdAt-a.createdAt)));
const storage=multer.diskStorage({destination:(req,file,cb)=>cb(null,UPLOAD_DIR),filename:(req,file,cb)=>cb(null,crypto.randomUUID()+path.extname(file.originalname).toLowerCase())});
const upload=multer({storage,limits:{fileSize:8*1024*1024},fileFilter:(req,file,cb)=>cb(null, /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype))});
app.post('/api/artworks',upload.single('image'),(req,res)=>{
 if(req.headers['x-admin-password']!==ADMIN_PASSWORD){if(req.file)fs.unlinkSync(req.file.path);return res.status(401).json({error:'Password not accepted. Uploads are restricted to the artist and trusted adult.'});}
 if(!req.file)return res.status(400).json({error:'Please choose an image file.'});
 const title=(req.body.title||'Untitled doodle').trim().slice(0,80);const category=(req.body.category||'Other').trim().slice(0,40);const description=(req.body.description||'').trim().slice(0,300);
 const item={id:crypto.randomUUID(),title,category,description,image:'/uploads/'+req.file.filename,likes:0,createdAt:Date.now()};const all=readArt();all.push(item);saveArt(all);res.status(201).json(item);
});
app.post('/api/artworks/:id/like',(req,res)=>{const all=readArt();const item=all.find(x=>x.id===req.params.id);if(!item)return res.status(404).json({error:'Artwork not found'});item.likes=Math.min(1000000,(item.likes||0)+1);saveArt(all);res.json({likes:item.likes});});
app.use(express.static(path.join(__dirname,'..','dist')));
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'..','dist','index.html')));
app.listen(PORT,'0.0.0.0',()=>console.log(`Doodle with Rheer listening on ${PORT}`));
