# **Next.js Authentication System (JWT + MongoDB + TypeScript)**

A secure, full-stack authentication system built with **Next.js 13+**, **TypeScript**, **JWT**, and **MongoDB**.
This project implements signup, login, token generation, refresh tokens, and protected API routes with a clean and modular architecture.

---

## 🚀 **Features**

* 🔐 **User Authentication** (Signup & Login)
* 🔑 **JWT-based Access & Refresh Tokens**
* 🔄 **Token Refresh Flow**
* 🛡️ **Protected API Routes**
* 📦 **MongoDB User Storage (via Mongoose)**
* 🧩 **TypeScript for type-safe development**
* 📁 Clean folder structure using `src/`
* 🌱 Environment-based configuration

---

## 🛠️ **Tech Stack**

* **Next.js 13+**
* **React**
* **TypeScript**
* **MongoDB / Mongoose**
* **JSON Web Tokens (JWT)**
* **bcrypt** for hashing passwords

---

## 📂 **Project Structure**

```
src/
 ├── app/
 │    ├── api/
 │    │    ├── auth/
 │    │    │     ├── signup/route.ts
 │    │    │     ├── login/route.ts
 │    │    │     └── refresh/route.ts
 │    ├── (pages)...
 │
 ├── lib/
 │    ├── db.ts
 │    ├── auth.ts
 │    └── utils.ts
 │
 ├── models/
 │    └── User.ts
 │
 ├── middleware.ts
```

---

## 🔧 **Environment Variables**

Create a `.env.local` file and add:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_access_token_secret
JWT_REFRESH_SECRET=your_refresh_token_secret
```

---

## ▶️ **Getting Started**

### **1. Clone the repository**

```bash
git clone https://github.com/Rohan0112/NextJs-Auth-Project
cd NextJs-Auth-Project
```

### **2. Install dependencies**

```bash
npm install
```

### **3. Run the development server**

```bash
npm run dev
```

---

## 🔐 **Authentication Flow**

### **Signup**

* User provides email + password
* Password is hashed using **bcrypt**
* User stored in MongoDB

### **Login**

* Validate credentials
* Generate **Access Token** + **Refresh Token**

### **Access Token**

* Short-lived
* Used for API calls

### **Refresh Token**

* Long-lived
* Generates new access tokens when expired

### **Protected Routes**

* Middleware validates the access token
* If invalid → returns 401
* If expired → client uses refresh token

---

## 📦 **API Endpoints**

| Method | Endpoint            | Description                  |
| ------ | ------------------- | ---------------------------- |
| POST   | `/api/auth/signup`  | Register a new user          |
| POST   | `/api/auth/login`   | Login & receive tokens       |
| POST   | `/api/auth/refresh` | Refresh expired access token |
| GET    | `/api/protected`    | Example of a protected route |

---

## 🧪 **Example Protected API Route**

```ts
export async function GET(req: Request) {
  const user = await verifyAccessToken(req);

  if (!user) {
    return new Response("Unauthorized", { status: 401 });
  }

  return new Response(JSON.stringify({ message: "Protected Data" }));
}
```

---

## 🧱 **Security Features**

* Password hashing
* Token expiration handling
* Protected route middleware
* Refresh token rotation
* Secure JWT signing with secrets

---

## 🤝 **Contributing**

Feel free to open issues or submit PRs to improve the project.

---

## 📄 **License**

---

If you want, I can also create a **README for your Project Management Tool backend**, or a **premium-looking GitHub banner + badges** to make your repo stand out.
