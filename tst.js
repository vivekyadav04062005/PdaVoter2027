let A={
  "university": {
    "university_id": "LU001",
    "university_name": "University of Lucknow",
    "location": {
      "city": "Lucknow",
      "state": "Uttar Pradesh",
      "country": "India"
    },

    "departments": [
      {
        "department_id": "D101",
        "department_name": "Science",

        "courses": [
          {
            "course_id": "C101",
            "course_name": "B.Sc",
            "duration": "3 Years",

            "students": [
              {
                "student_id": 101,
                "name": "Muskan Yadav",
                "age": 21,
                "gender": "Female",

                "contact": {
                  "email": "muskan@example.com",
                  "phone": "9876543210",
                  "address": {
                    "city": "Lucknow",
                    "state": "Uttar Pradesh",
                    "pincode": 226010
                  }
                },

                "academic_details": {
                  "semester": 5,
                  "subjects": [
                    {
                      "subject_name": "Botany",
                      "marks": 85,
                      "grade": "A"
                    },
                    {
                      "subject_name": "Chemistry",
                      "marks": 78,
                      "grade": "B"
                    },
                    {
                      "subject_name": "Zoology",
                      "marks": 90,
                      "grade": "A+"
                    }
                  ],
                  "attendance": {
                    "total_classes": 120,
                    "attended": 110,
                    "percentage": 91.6
                  }

                },

                "skills": [
                  "HTML",
                  "CSS",
                  "JavaScript",
                  "Communication"
                ],

                "projects": [
                  {
                    "project_id": 1,
                    "title": "Student Management System",
                    "technology": ["HTML", "CSS", "JavaScript"],
                    "status": "Completed"
                  },
                  {
                    "project_id": 2,
                    "title": "Weather Application",
                    "technology": ["JavaScript", "API"],
                    "status": "In Progress"
                  }
                ],

                "is_active": true
              },

              {
                "student_id": 102,
                "name": "Rahul Sharma",
                "age": 22,
                "gender": "Male",

                "contact": {
                  "email": "rahul@example.com",
                  "phone": "9876501234",
                  "address": {
                    "city": "Kanpur",
                    "state": "Uttar Pradesh",
                    "pincode": 208001
                  }
                },

                "academic_details": {
                  "semester": 5,
                  "subjects": [
                    
                    {
                      "subject_name": "Botany",
                      "marks": 72,
                      "grade": "B"
                    },
                    {
                      "subject_name": "Chemistry",
                      "marks": 81,
                      "grade": "A"
                    },
                    {
                      "subject_name": "Zoology",
                      "marks": 75,
                      "grade": "B"
                    }
                  ],
                  "attendance": {
                    "total_classes": 120,
                    "attended": 100,
                    "percentage": 83.3
                  }
                },

                "skills": [
                  "Python",
                  "Java",
                  "HTML"
                ],

                "projects": [
                  {
                    "project_id": 3,
                    "title": "Library Management System",
                    "technology": ["Java", "MySQL"],
                    "status": "Completed"
                  }
                ],



                "is_active": true
              }
            ]
          }
        ]
      },

      {
        "department_id": "D102",
        "department_name": "Commerce",

        "courses": [
          {
            "course_id": "C102",
            "course_name": "B.Com",
            "duration": "3 Years",

            "students": [
              {
                "student_id": 103,
                "name": "Priya Singh",
                "age": 20,
                "gender": "Female",

                "contact": {
                  "email": "priya@example.com",
                  "phone": "9876512340",
                  "address": {
                    "city": "Agra",
                    "state": "Uttar Pradesh",
                    "pincode": 282001
                  }
                },

                "academic_details": {
                  "semester": 3,
                  "subjects": [
                    {
                      "subject_name": "Accountancy",
                      "marks": 88,
                      "grade": "A"
                    },
                    {
                      "subject_name": "Economics",
                      "marks": 92,
                      "grade": "A+"
                    }
                  ],
                  "attendance": {
                    "total_classes": 100,
                    "attended": 95,
                    "percentage": 95
                  }
                },

                "skills": [
                  "Accounting",
                  "Excel",
                  "Communication"
                ],

                "projects": [
                  {
                    "project_id": 4,
                    "title": "Financial Analysis",
                    "technology": ["Excel", "Power BI"],
                    "status": "Completed"
                  }
                ],

                "is_active": true
              }
            ]
          }
        ]
      }
    ]
  }
}

console.log(A.university.departments[0].courses.students)