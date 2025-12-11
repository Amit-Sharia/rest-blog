const express = require("express");
const app = express();
const { v4: uuidv4 } = require("uuid");

const methodOverride = require("method-override");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method")); // <- must come BEFORE your route declarations

const path = require("path");
app.use(express.static(path.join(__dirname, "public")));


//Note: res.render needs the view engine set (app.set("view engine","ejs")) 
// and app.use(express.urlencoded({ extended: true })) 
// must be present — you already had those earlier.
app.set("view engine","ejs")
app.use(express.urlencoded({ extended: true }))
app.use(express.json()); // to get the json data and understand the json data 
// comming from the post req or any thing else 

let posts =[];

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to my Node.js Revision Project!");
});

// Start server
app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

app.post("/posts",(req,res)=>{
    console.log("POST/posts body:",req.body);
    const {name,post}=req.body;
    posts.push({id: uuidv4(),name,post});
    res.redirect("/posts"); //Redirect = “after finishing this operation, send the user to another page.”
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});


app.get("/posts/:id",(req,res)=>{
    const {id}=req.params;
    const post=posts.find(p=> p.id===id);
    if(!post){
        return res.send("post not found")
    }
    res.render("show.ejs",{post});
});

// show edit form
app.get("/posts/:id/edit", (req, res) => {
  const { id } = req.params;
  const post = posts.find(p => p.id === id);
  if (!post) return res.send("Post not found");
  res.render("edit.ejs", { post });
});

// update (PATCH)
app.patch("/posts/:id", (req, res) => {
  const { id } = req.params;
  const { name, post: newPost } = req.body;
  const post = posts.find(p => p.id === id);

  post.name = name;
  post.post = newPost;

  res.redirect(`/posts/${id}`);
});


// delete
app.delete("/posts/:id", (req, res) => {
  const { id } = req.params;
  posts = posts.filter(p => p.id !== id);
  res.redirect("/posts");
});
