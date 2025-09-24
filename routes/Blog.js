const express = require('express');

const router = express.Router();
const path = require('path');
const blogs = require('../data/Blogs');

router.get('/', (req, res) => {
    res.render('home');
});

router.get('/blog', (req, res) => {
    // res.sendFile(path.join(__dirname, '../templates/blogHome.html'));
    res.render('blogHome', { blogs: blogs });
})

router.get('/blogpost/:slug', (req, res) => {
    let myBlogs = blogs.filter((e) =>
        e.slug === req.params.slug)
    res.render('blogPage', { title: myBlogs[0].title ,
        content:myBlogs[0].content})
    
    // console.log(myBlogs);
    // res.sendFile(path.join(__dirname, '../templates/blogPage.html'));
    
})

module.exports = router;