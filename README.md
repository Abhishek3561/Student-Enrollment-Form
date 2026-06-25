# Student Enrollment Form using JsonPowerDB (JPDB)

##  Project Overview
This is a serverless web application built using HTML, CSS, JavaScript, Bootstrap, and JsonPowerDB (JPDB).  
It demonstrates CRUD operations (Create, Read, Update) without any backend server.

The system manages student records using Roll-No as the Primary Key and performs real-time database operations.

---

##  Features
- Add new student records
- Auto-check student by Roll No (Primary Key)
- Fetch and display existing data
- Update student records
- Reset form to initial state
- Serverless REST API integration (JPDB)
- Dynamic UI enable/disable control

---

##  Technologies Used
- HTML5
- CSS3 (Custom + Bootstrap 5)
- JavaScript (ES6)
- jQuery
- JsonPowerDB (JPDB)
- REST API

---

##  Database Details

Database Name: SCHOOL-DB  
Relation Name: STUDENT-TABLE  
Primary Key: Roll-No  

Fields:
- Roll-No
- Full-Name
- Class
- Birth-Date
- Address
- Enrollment-Date

---

##  JPDB API Used

- GET_BY_KEY → Check if record exists
- PUT → Insert new record
- UPDATERecord → Update existing record

---

##  JPDB Base URL
http://api.login2explore.com:5577

---

##  Application Flow

1. Page Load  
   - Only Roll No field is enabled  
   - All other fields and buttons are disabled  

2. Enter Roll No  
   - System checks record using GET_BY_KEY  

3. If Record NOT FOUND  
   - Enable Save + Reset buttons  
   - Allow user to enter new data  

4. If Record FOUND  
   - Auto-fill form with data  
   - Enable Update + Reset buttons  
   - Roll No becomes disabled  

5. Save / Update  
   - Data stored/updated in JsonPowerDB  
   - Form resets after operation  

---

##  Project Structure

Student-Enrollment-Form-JPDB/
│
├── index.html
├── style.css
├── script.js
└── README.md

---

##  How to Run Project

1. Clone repository
git clone https://github.com/your-username/student-enrollment-jpdb.git


2. Open project folder

3. Run `index.html` in browser

---

##  Key Learning Outcomes
- Serverless database integration using JPDB
- CRUD operations using REST APIs
- Primary key based record handling
- Dynamic form control using JavaScript
- Real-world micro project implementation

---

## Author
Abhishek Tyagi  

GitHub: https://github.com/your-username  

---
