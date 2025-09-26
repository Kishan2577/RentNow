RentNow 🏠📦

A full-stack rental marketplace web application built with the MERN stack (MongoDB, Express.js, React, Node.js).
Users can rent items from others or list their own items for rent, making sharing easy and affordable.

✨ Features

✅ User Authentication – Signup/Login with JWT authentication
✅ Role-based access – Renters and Owners have separate dashboards
✅ Browse & Search – Find items to rent with filters and search functionality
✅ Add Listings – Post your own items for rent with images, price, and details
✅ Rent Items – Book and pay for rentals seamlessly
✅ Real-time Updates – Listings and availability update dynamically
✅ Secure Payments – Integrated payment gateway (Stripe/PayPal placeholder)
✅ Responsive Design – Works across desktop, tablet, and mobile

📸 Screenshots

Replace these links with your actual app screenshots

Homepage


Browse Items


Add Listing


User Dashboard


🛠️ Tech Stack

Frontend:

React.js

React Router

Tailwind CSS / Bootstrap (choose whichever you used)

Axios

Backend:

Node.js

Express.js

MongoDB + Mongoose

JWT Authentication

Multer (for file uploads)

Other Tools:

Git & GitHub

Postman (API testing)

Cloudinary / AWS S3 (for image storage if used)

📂 Project Structure
RentNow/
 ├── Frontend/         # React frontend
 │   ├── src/
 │   ├── public/
 │   └── package.json
 ├── Backend/          # Express backend
 │   ├── src/
 │   ├── routes/
 │   ├── models/
 │   ├── controllers/
 │   └── package.json
 ├── .gitignore
 ├── README.md
 └── package.json      # optional root config

⚙️ Installation & Setup
Clone the repo
git clone https://github.com/your-username/RentNow.git
cd RentNow

Backend Setup
cd Backend
npm install


Create a .env file inside Backend/ with:

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
CLOUDINARY_URL=your_cloudinary_url   # if used


Run server:

npm run dev

Frontend Setup
cd Frontend
npm install
npm start


The app will run on http://localhost:3000

🚀 Deployment

Frontend: Deployed on Vercel / Netlify

Backend: Deployed on Render / Railway / Heroku

Database: MongoDB Atlas

📌 Roadmap

 Add review & rating system ⭐

 Add wishlist functionality ❤️

 Enable real-time chat between renter & owner 💬

 Add push notifications 🔔

🤝 Contributing

Contributions are welcome! Feel free to fork this repo and create a pull request.

📜 License

This project is licensed under the MIT License.

👨‍💻 Author

RentNow – Rental Marketplace
