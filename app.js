const express = require("express");
const app = express();
const mysql = require("mysql");
const list = [];

const sql = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "form1",
});

sql.connect((err) => {
  if (err) throw err;
  console.log("MYSQL connect Success");
});

app.get("/", (req, res) => {
  let qur = `SELECT * FROM student_form`;
  sql.query(qur, (err, list) => {
    if (err) throw err;

    res.render("index.ejs", { list, editid: null });
  });
});

app.get("/creatdata", (req, res) => {
  const { id, name, course, passout, city } = req.query;

  if (id) {
    const upQry = `UPDATE student_form SET name='${name}', course='${course}', passout='${passout}', city='${city}' WHERE id='${id}'`;
    sql.query(upQry, (err) => {
      if (err) throw err;
      res.redirect("/");
    });
  } else {
    var qry = `INSERT INTO student_form (name, course, passout, city) VALUES ('${name}','${course}','${passout}','${city}')`;
    console.log(qry);
    sql.query(qry, [name, course, passout, city], (err) => {
      if (err) throw err;
      console.log("data succsess");
      res.redirect("/");
    });
  }
});
app.get("/deletedata/:deleteid", (req, res) => {
  const id = req.params.deleteid;
  console.log(id);
  const qry = `DELETE FROM student_form WHERE id = ${id}`;

  sql.query(qry, (err) => {
    if (err) throw err;
    res.redirect("/");
  });
});
app.get("/updata/:id", (req, res) => {
  const id = req.params.id;
  console.log(id);
  const qry = `SELECT * FROM student_form WHERE id = ${id}`;
  let qur = `SELECT * FROM student_form`;
  sql.query(qry, (err, result) => {
    sql.query(qur, (err, list) => {
      if (err) throw err;

      console.log(result);

      res.render("index.ejs", { list, editid: result[0] });
    });
  });
});

app.get("/searchdata", (req, res) => {
  const sr = req.query.search;
  console.log(sr);
  const qry = `SELECT * FROM student_form WHERE name LIKE '${sr}'`;

  sql.query(qry, (err, list) => {
    if (err) throw err;

    res.render("index.ejs", { list, editid: null });
  });
});

app.listen(3300, () => {
  console.log("server: 3300");
});
