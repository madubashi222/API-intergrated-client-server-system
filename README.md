
# System Development Process (Step-by-Step Instructions)

This section explains the full process followed to build the Clothing Inventory Management System using Node.js, MongoDB, GitHub OAuth, API Keys, and public APIs.

## 1. Project Planning & Requirement Analysis

* Identified the need for a simple clothing inventory system for shop owners.
* Determined required features:

  * Add, update, delete inventory items
  * View stock levels
  * Track sales
  * Low stock alerts
  * Weather integration for seasonal planning
  * Currency conversion for supplier/customer transactions
* Chose technologies:

  * Node.js + Express for backend
  * MongoDB for database
  * HTML, CSS, JavaScript for frontend
  * GitHub OAuth 2.0 for secure login
  * API Key for application-level access

---

## 2. Initialize the Backend Server (Node.js + Express)

* Created a new Node.js project using:

  ```bash
  npm init -y
  ```
* Installed required packages:

  ```bash
  npm install express mongoose dotenv axios cors passport express-session
  npm install passport-github2 nodemon
  ```
* Created the main `server.js` file.
* Configured Express, sessions, CORS, JSON body parsing, and router mounting.

---

## 3. Connect to MongoDB (Atlas or Local)

* Created a MongoDB Atlas cluster.
* Generated a connection string and added it to `.env`:

  ```
  MONGODB_URI=your-connection-url
  ```
* Established the database connection in `server.js`.

---

## 4. Created Database Models

Two collections were created:

### Item Model

* Stores item details (SKU, name, price, quantity).
* Helps track current inventory.

### Sale Model

* Records each sale.
* Automatically adjusts item quantity.

---

## 5. Implemented API Key Authentication

* Added an `APP_API_KEY` environment variable in `.env`.
* Built middleware to validate API keys on secure routes.
* Used for app-level access (POST, PUT, DELETE requests).

---

## 6. Implemented GitHub OAuth 2.0 Authentication

* Created a GitHub OAuth App.
* Configured:

  ```
  GITHUB_CLIENT_ID
  GITHUB_CLIENT_SECRET
  GITHUB_CALLBACK_URL
  ```
* Used Passport.js (`passport-github2`) to authenticate shop owners.
* Sessions were used to maintain login state.

---

## 7. Created Backend Routes

Three main route groups:

### 1. Authentication Routes

* Login with GitHub
* Logout
* Retrieve current user session

### 2.Inventory Routes

* Add new item
* Update item
* Delete item
* View inventory records
* Record a sale
* Low-stock alert check

### 3.API Key Routes

* Validate API key
* Allow app-level data access

---

## 8. Integrated Public APIs

### Weather API (OpenWeatherMap)

* Used to check weather for predicting seasonal demand.
* Endpoint:

  ```
  GET /weather?city=Colombo
  ```

### Currency Conversion API (exchangerate.host)

* Convert currency for suppliers/customers.
* Endpoint:

  ```
  GET /convert?from=USD&to=LKR&amount=10
  ```

These help shop owners make smarter stocking decisions.

---

## 9. Developed the Frontend (HTML, CSS, JavaScript)

* Created `index.html` for user interface.
* Built forms for:

  * Login
  * Add item
  * Update item
  * Delete item
  * Currency converter
  * Weather search
* Used AJAX (`fetch`) to call backend routes.
* Displayed inventory in a table with auto-refresh.

---

## 10. Testing the Entire System

* Tested all API routes using Postman.
* Tested OAuth login workflow.
* Verified API Key access.
* Checked:

  * Adding items
  * Updating items
  * Sales tracking
  * Weather API responses
  * Currency conversion responses
* Ensured proper error handling and validations.

---

## 11. Final Deployment-Ready Structure

* Backend in `/server` folder
* Frontend in `/client` folder
* `.env` for sensitive settings
* Configured global error-handling and static file serving
* Nodemon for development mode

---

## 12. Running the System Locally

1. Navigate to the server folder:

   ```bash
   cd server
   ```
2. Start the backend:

   ```bash
   npm run dev
   ```
3. Open the client:

   * Open `client/index.html` manually
   * OR use "Live Server" extension

