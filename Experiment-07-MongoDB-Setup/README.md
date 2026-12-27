# Experiment 7 - MongoDB Database and Collection Setup

Run these commands in `mongosh` (local MongoDB or Atlas connection).

```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({
  rollNo: "ECE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "ECE"
})
show dbs
show collections
db.students.find()
```

MongoDB creates a database persistently after data is stored. Replace sample student details with your own test data.
