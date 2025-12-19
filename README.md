# Instagram Follower Analyzer

A privacy-focused web application to analyze your Instagram followers and following lists. Discover who doesn't follow you back, who you don't follow back, and view your mutual followers - all without logging in or sharing your credentials.

## 🔒 Privacy First

- **No Login Required**: Never asks for your Instagram credentials
- **100% Local**: All processing happens on your device (If you want to run locally)
- **No Data Storage**: We don't store or transmit your data anywhere
- **Open Source**: Inspect the code yourself - complete transparency

## ✨ Features

- 📊 **Comprehensive Statistics**: View follower and following counts at a glance
- 👥 **Not Following Back**: See who you follow that doesn't follow you back
- 🔄 **Not Followed Back**: Discover who follows you that you don't follow back
- 🤝 **Mutual Followers**: View your mutual connections
- 🔍 **Search Functionality**: Quickly find specific users in any list
- 🔗 **Direct Links**: Click to view profiles directly on Instagram - So you can directly unfollow.😂

## 🚀 Getting Started

### Prerequisites

- Python 3.7 or higher
- Node.js 16 or higher
- npm or yarn

Or simply use Docker (recommended):
- Docker and Docker Compose

### Installation

#### Option 1: Docker (Recommended)

**Production Mode:**
```bash
# Clone the repository
git clone https://github.com/yourusername/instagram-analytics.git
cd instagram-analytics

# Start the containers
docker-compose up -d
```

**Development Mode:**
```bash
# Start with hot reload
docker-compose -f docker-compose.dev.yml up
```

Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

**Docker Commands:**
```bash
make build    # Build Docker images
make up       # Start production containers
make dev      # Start development containers with hot reload
make logs     # View container logs
make down     # Stop containers
make clean    # Remove containers, images, and volumes
```

#### Option 2: Manual Installation

##### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/instagram-analytics.git
cd instagram-analytics
```

##### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

##### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### Running Locally

#### Option 1: Docker

```bash
# Production mode
docker-compose up -d

# Development mode with hot reload
docker-compose -f docker-compose.dev.yml up
```

#### Option 2: Manual

##### 1. Start the Backend Server

```bash
cd backend
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

##### 2. Start the Frontend Development Server

In a new terminal:

```bash
cd frontend
npm run dev
```

The application will open at `http://localhost:3000`

## 📥 How to Get Your Instagram Data

### Step 1: Request Your Data Export

1. Open Instagram and go to **Settings**
2. Navigate to **Accounts Center**
3. Select **Your Information and permissions**
4. Click **Export your information**
5. Click **Create Export**
6. Choose your Instagram profile
7. Select export method (Device or external service) - I'll explain based on export to device.

### Step 2: Customize Your Export

1. Click **Customise the information**
2. **Unselect all** options
3. Scroll down to **Connections**
4. Select **Only**: Followers and following
5. Click **Save**

### Step 3: Configure Export Settings

1. **Date Range**: Select "All time"
2. **Format**: Select "JSON"
3. **Media quality**: Select "Lower quality"
4. Click **Start Export**
5. Enter your Instagram password when prompted (for security verification - This is from instagram not from us)

### Step 4: Download Your Data

1. Wait for Instagram to prepare your data (typically 30 min - 1 hr for this minimal export)
2. Check your email or Instagram notifications for the download link
3. Download the ZIP file. Extract the ZIP file to a folder

### Step 5: Locate Your Files

Find these files in the extracted folder:
- `followers_1.json` in the `CONNECTIONS/followers_and_following` folder
- `following.json` in the `CONNECTIONS/followers_and_following` folder

## 📖 How to Use

1. Open the application in your browser
2. Click "Choose File" for **Followers File** and select your `followers_1.json`
3. Click "Choose File" for **Following File** and select your `following.json`
4. Click "Analyze"
5. View your statistics and browse through different lists using the tabs

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **Python**: Backend processing and data analysis
- **Uvicorn**: ASGI server for running the application

### Frontend
- **React**: UI library for building the interface
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API requests

### DevOps
- **Docker**: Containerization platform
- **Docker Compose**: Multi-container orchestration
- **Nginx**: Web server for production frontend

## 🐳 Docker Architecture

### Production Setup
- **Backend**: Python FastAPI application running on port 8000
- **Frontend**: React app built and served by Nginx on port 3000
- **Network**: Isolated bridge network for inter-container communication
- **Reverse Proxy**: Nginx proxies `/api` requests to backend

### Development Setup
- **Hot Reload**: Both frontend and backend support live code reloading
- **Volume Mounts**: Source code mounted for instant updates
- **Node Modules**: Cached in anonymous volume for faster startup


## 🔐 Security & Privacy Notes

- **All processing is client-side**: Your data never leaves your device
- **No authentication**: We never ask for your Instagram password
- **No tracking**: No analytics or tracking scripts
- **No external requests**: Data is only sent to your local backend server
- **Safe to use**: Instagram data files contain only public information

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## ⚠️ Disclaimer

This tool is not affiliated with, authorized, maintained, sponsored, or endorsed by Instagram or any of its affiliates. This is an independent application that uses publicly available data provided by Instagram's data export feature.

## 💬 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Made with ❤️ for privacy-conscious Instagram users**
