app.post("/register", (req, res) => {
  const { name, username, email, phone, password, confirm_password, gender } = req.body;

  const sql = "INSERT INTO users (name, username, email, phone, password, gender) VALUES (?, ?, ?, ?, ?, ?)";
  
  db.query(sql, [name, username, email, phone, password, gender], (err, result) => {
    if (err) throw err;
    res.send("Registration Successful!");
  });
});
