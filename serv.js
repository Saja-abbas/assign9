var express = require ('express');
var app = express ()
 app.set ('view engine', 'ejs');
 app.set ('views', 'assets');
 app.set ('views', 'css');
 app.set ('views', 'javascript');
 app.set ('views', 'view');

 app.use (express.static('assets'));
 app.use (express.static('css'));
 app.use (express.static('javascript'));
 app.use (express.static('view'));

 
app.get ('/home',function(req,res){
    res.render('home');
});

app.get ('/about',function(req,res){
    res.render('about');
});
app.get ('/contact',function(req,res){
    res.render('contact');
});
app.get ('/education',function(req,res){
    res.render('education');
});

app.get ('/skills',function(req,res){
    res.render('skills');
});

app.get ('/projects',function(req,res){
    res.render('projects');
});

app.listen(9090)

