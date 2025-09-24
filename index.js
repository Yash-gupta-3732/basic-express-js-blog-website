const express = require('express');
const path = require('path');
const { engine } = require('express-handlebars');

const app = express()
const port = 3000

app.engine('handlebars', engine()); // setting up the handlebars engine
app.set('view engine', 'handlebars'); // setting the view engine to handlebars
app.set('views', './views'); // setting the views directory

app.use(express.static(path.join(__dirname, 'static'))) // to serve static files like css, js, images
app.use('/', require(path.join(__dirname, 'routes/Blog.js'))) // using the blog routes


app.listen(port, () => { // stating the server on a port
  console.log(`Example app listening on port http://localhost:${port}`)
})
