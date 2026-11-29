Assignment Tracker

This application is an assignment tracker for students who want to keep track of their assignments in an organized way. Students can add assignments, edit their details (such as the due date or goal), and delete assignments once they are finished.

Live site: https://assignment-tracker-m5q1.onrender.com/


Features
- Create, view, edit and delete assignments (full CRUD)
- Each assignment has a title, course, due date, goal and status
- Delete asks for confirmation before removing an assignment
- Shared header and footer, and a splash home page

Tech stack
Node.js, Express, EJS, MongoDB Atlas with Mongoose, Bootstrap


Styling and external resources
- Bootstrap 5.3.3, loaded from the jsDelivr CDN: https://getbootstrap.com
- Open Sans font, loaded from Google Fonts
- The styling in style.css is my own code.

Sources
- Claude (Anthropic) helped me debug errors and helped write parts of the code:
  - routes/assignments.js: the list, create, edit and update routes
  -views/assignments/edit.ejs: the edit form
  - the confirm() pop-up used on the Delete button in views/assignments/list.ejs
- All other code was written by me.