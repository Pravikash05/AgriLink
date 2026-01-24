const mysql = require("mysql2");
const { faker } = require('@faker-js/faker');

// Connect to MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Pravikash@123',
    database: 'agrilink'
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected!");
});

// Generate a realistic user
function generateUser() {
    return {
        name: faker.person.fullName(), // full name
        username: faker.internet.userName(), // username
        email: faker.internet.email(), // email
        phone: faker.phone.number('##########'), // 10-digit phone
        password: faker.internet.password({ length: 8 }), // password
        gender: faker.helpers.arrayElement(['Male', 'Female', 'Prefer not to say']) // gender
    };
}

// Insert 1000 users
let inserted = 0;

for (let i = 0; i < 1000; i++) {
    const user = generateUser();
    const sql = "INSERT INTO users (name, username, email, phone, password, gender) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(sql, [user.name, user.username, user.email, user.phone, user.password, user.gender], (err, result) => {
        if (err) throw err;
        inserted++;
        if (inserted === 1000) {
            console.log("✅ 1000 realistic sample users inserted!");
            db.end();
        }
    });
}
