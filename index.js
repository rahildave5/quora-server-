const express = require("express");
const port = 8080;
const app = express();
const path = require("path");
const { v4: uuidv4 } = require('uuid');



app.use(express.urlencoded({ extended: true}));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(express.static(path.join(__dirname, "public"))); 

let posts = [
    {
        id : uuidv4(),
        username : "daverahil",
        content : "have a good day"
    },

    {
        id : uuidv4(),
        username : "dd_rahil",
        content : "see you tomorrow"
    },

    {
        id : uuidv4(),
        username : "rd",
        content : "good morning"
    }
];

  

app.get("/posts", (req,res) => {     
    res.render("index.ejs", {posts}); 
});

app.get("/posts/new", (req,res) => {     
    res.render("new.ejs"); 
});

app.post("/posts", (req,res) => {
    let{ username, content }= req.body ;
    let id = uuidv4();
    posts.push({ id, username, content });
    console.log("post created"); 
    res.redirect("/posts");
});

app.get("/posts/:id", (req,res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    
    if (!post) {
        return res.status(404).send("Post not found");
    }
    
    res.render("show.ejs", {post}); 
});



app.get("/", (req,res) => {     
    res.send("Server is working! Go to /posts to see the posts.");
});



app.listen(port, () => {
    console.log(`listening to port ${port}`);
})