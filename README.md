# 🎬 Movie Database API

This project is a simple yet powerful API for managing movies and directors. It provides a RESTful interface to perform CRUD (Create, Read, Update, Delete) operations on directors and movies stored in an SQLite database. This project aims to provide a solid foundation for building more complex movie management applications.

🚀 **Key Features:**

*   **Director Management:**
    *   Create, read, update, and delete directors via API endpoints.
    *   Retrieve all directors or a specific director by ID.
*   **Movie Management:** (Potentially, based on database schema)
    *   Define and manage movie data, including titles, directors, and other relevant information.
*   **SQLite Database:**
    *   Uses SQLite for persistent data storage, making it easy to set up and deploy.
    *   Database schema defined for `movies` and `directors` tables.
*   **RESTful API:**
    *   Provides a clean and consistent API for interacting with the data.
*   **Data Seeding:**
    *   Automatically seeds the database with initial data for testing and demonstration purposes.
*   **Error Handling:**
    *   Comprehensive error handling to provide informative feedback to the client.
*   **Validation:**
    *   Validates request bodies to ensure data integrity.
*   **CORS Support:**
    *   Enables Cross-Origin Resource Sharing (CORS) to allow requests from different origins.

🛠️ **Tech Stack:**

*   **Backend:**
    *   [Node.js](https://nodejs.org/en/) - JavaScript runtime environment
    *   [Express.js](https://expressjs.com/) - Web application framework
*   **Database:**
    *   [SQLite](https://www.sqlite.org/index.html) - Embedded SQL database engine
    *   [sqlite3](https://www.npmjs.com/package/sqlite3) - SQLite driver for Node.js
*   **Utilities:**
    *   [dotenv](https://www.npmjs.com/package/dotenv) - Loads environment variables from `.env` file
    *   [cors](https://www.npmjs.com/package/cors) - Middleware for enabling CORS
*   **Other:**
    *   JavaScript (ES6+)

📦 **Getting Started:**

### Prerequisites

*   [Node.js](https://nodejs.org/en/) (v14 or higher)
*   [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)

### Installation

1.  Clone the repository:

    ```bash
    git clone <repository_url>
    cd <repository_directory>
    ```

2.  Install dependencies:

    ```bash
    npm install  # or yarn install
    ```

3.  Create a `.env` file in the root directory and configure environment variables (if needed). Example:

    ```
    PORT=3200
    DB_SOURCE=movies.db
    ```

### Running Locally

1.  Start the server:

    ```bash
    npm start  # or yarn start
    ```

2.  The server will be running at `http://localhost:3200` (or the port specified in your `.env` file).

💻 **Usage:**

Once the server is running, you can use any HTTP client (e.g., `curl`, `Postman`, `Insomnia`) to interact with the API endpoints.

**Example Endpoints:**

*   `GET /directors`: Retrieve all directors.
*   `GET /directors/:id`: Retrieve a director by ID.
*   `POST /directors`: Create a new director (request body: `{ "name": "Director Name" }`).
*   `PUT /directors/:id`: Update a director (request body: `{ "name": "New Director Name" }`).
*   `DELETE /directors/:id`: Delete a director.

📂 **Project Structure:**

```
├── .env                # Environment variables
├── database.js         # Database initialization and connection
├── node_modules/       # Node.js dependencies
├── package.json        # Project metadata and dependencies
├── package-lock.json   # Dependency versions (npm)
├── README.md           # Project documentation (this file)
└── server.js           # Main server application
```