# 🌍 Wonderlust – Travel & Accommodation Booking Platform

A full-stack travel and accommodation listing web application inspired by Airbnb. Wonderlust allows users to explore travel stays, discover accommodation listings, and manage their own property listings through a user-friendly interface.

## ✨ About the Project

Wonderlust is a full-stack web application built to simplify the process of discovering and managing travel accommodations.

The platform provides user authentication, accommodation listing management, and CRUD operations, making it easier for users to create, view, update, and delete property listings.

## 🚀 Features

- 🔐 **User Authentication** – Secure user registration and login using Passport.js.
- 🏡 **Accommodation Listings** – Explore available travel and accommodation properties.
- ➕ **Create Listings** – Add new accommodation listings.
- ✏️ **Update Listings** – Edit existing property information.
- 🗑️ **Delete Listings** – Remove unwanted listings.
- 👤 **User Management** – Authentication-based user functionality.
- 🗄️ **Database Integration** – MongoDB for storing application data.
- 🎨 **Dynamic UI** – EJS templates for rendering dynamic web pages.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modeling |
| EJS | Dynamic templating |
| Passport.js | User authentication |
| HTML5 | Page structure |
| CSS3 | Styling |
| JavaScript | Application functionality |

## 📂 Project Structure

```text
Wonderlust/
│
├── Init/
│
├── models/
│
├── public/
│   └── css/
│
├── views/
│
├── app.js
├── package.json
├── package-lock.json
└── .gitignore
```

## ⚙️ Installation & Setup

Follow these steps to run Wonderlust locally.

### 1. Clone the Repository

```bash
git clone https://github.com/kajalpa302005/Wonderlust.git
```

### 2. Navigate to the Project

```bash
cd Wonderlust
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the environment variables required by your application.

Example:

```env
MONGO_URL=your_mongodb_connection_string
SECRET=your_session_secret
```

Use the exact variable names expected by your `app.js` file.

### 5. Start the Application

```bash
node app.js
```

Open the local URL displayed in your terminal.

## 🔒 Security

- Keep database credentials private.
- Store sensitive configuration in environment variables.
- Never commit your `.env` file to GitHub.
- Use secure authentication and session management.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack web development.
- RESTful application development.
- MongoDB database integration.
- User authentication using Passport.js.
- CRUD operations.
- Backend development using Node.js and Express.js.
- Dynamic web page rendering using EJS.

## 🔮 Future Improvements

- Advanced search and filtering.
- Interactive maps and location-based discovery.
- Online booking functionality.
- User reviews and ratings.
- Responsive UI improvements.
- Payment gateway integration.

## 👩‍💻 Author

**Kajal Pandey**

MCA Student | Full-Stack Developer | Open Source Enthusiast

- GitHub: [@kajalpa302005](https://github.com/kajalpa302005)
- LinkedIn: [Kajal Pandey](https://www.linkedin.com/in/kajal-pandey-3014732ba)

---

⭐ If you find this project interesting, consider giving it a star!

**Built with ❤️ by Kajal Pandey**
