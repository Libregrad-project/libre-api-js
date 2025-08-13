const polka = require('polka');
//const userRoutes = require('./routes/user.route');

const app = polka();

//app.use('/users', userRoutes);

app.use("/", (req, res) => {
    res.end("Hello, world.")
})

app.listen(3000, err => {
  if (err) throw err;
  console.log('> Server running at http://localhost:3000');
});