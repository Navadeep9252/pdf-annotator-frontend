# 📄 PDF Annotator Frontend

Frontend for the **PDF Annotator App** built with **React**.  
Allows users to register, login, upload PDF files, highlight text, and view/manage their documents in a personal dashboard.

---

## 🚀 Features
- 🔐 User Authentication (JWT integration with backend)  
- 📂 Upload and view PDFs in-browser (pagination & zoom)  
- ✨ Highlight text inside PDFs and persist annotations  
- 📚 Dashboard with user’s uploaded files (open, rename, delete)  

---

## 🛠️ Tech Stack
- React  
- react-pdf / pdfjs-dist  
- Context API (state management)  
- Axios (API calls)  

---

## ⚙️ Setup Instructions
1. Navigate to frontend folder:
   ```bash
   cd frontend
Install dependencies:

npm install


Create .env file in root:

REACT_APP_API_URL=http://localhost:5000


(replace with backend URL in production)

Start app:

npm start

✅ Deliverables

User-friendly React UI

PDF viewer with text highlighting

Dashboard (My Library) for managing PDFs

