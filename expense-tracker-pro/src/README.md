📌 Expense Tracker Pro

A modern React application for tracking personal expenses with full CRUD functionality, persistent storage, and clean component architecture.

🚀 Features

Add new expenses with title, amount, category, and date

Edit existing expenses

Delete expenses

Filter expenses by category

Automatically calculate total spending

Persistent data storage using localStorage

Smooth UI animations with Framer Motion

Fully responsive design

🧠 Technologies Used

React.js

React Hooks (useState, useEffect, useMemo)

JavaScript (ES6+)

CSS

Framer Motion

Lucide React Icons

🏗️ Project Structure
src/
 ├── main.jsx
 ├── App.jsx
 ├── styles.css

⚙️ Installation & Setup
npm install
npm run dev


Make sure you have Node.js installed.

💾 Data Persistence

Expenses are stored using the browser’s localStorage, ensuring data is preserved even after page refresh.

📈 Performance Optimization

Used useMemo to prevent unnecessary recalculations

Efficient state updates with immutable patterns

✏️ Editing Logic

The app determines whether to create or update an expense by checking for an existing ID, allowing seamless editing without duplication.

🧪 Edge Cases Handled

Empty state UI

Input validation

Controlled form inputs

Safe state updates

Unique keys for list rendering

🔮 Future Improvements

Monthly expense charts

Budget limits & alerts

Backend integration (Node.js + MongoDB)

Authentication

TypeScript migration

Export data to CSV

👨‍💻 Author

Almustapha Muhammad
Frontend Developer
React | JavaScript | UI 