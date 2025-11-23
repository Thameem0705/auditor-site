const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'contacts.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        process.exit(1);
    }
});

db.all(`SELECT * FROM contacts`, [], (err, rows) => {
    if (err) {
        throw err;
    }
    console.log('Contacts in database:');
    console.log(JSON.stringify(rows, null, 2));
    db.close();
});
