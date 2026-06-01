# Ritel DotNet - Modern Retail Management System

![DotNet](https://img.shields.io/badge/.NET-11.0.100--preview-512BD4)
![Blazor](https://img.shields.io/badge/Blazor-WebAssembly-512BD4)
![PWA](https://img.shields.io/badge/PWA-Enabled-5A0FC8)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-38BDF8)
![License](https://img.shields.io/badge/License-MIT-yellow)

A modern retail management system built with **.NET 11.0.100-preview** and **Blazor WebAssembly**, designed to help businesses manage customers, products, and sales transactions efficiently through a responsive and user-friendly Progressive Web Application (PWA).

---

## 📋 Table of Contents

- [Overview](#overview)
- [Objectives](#objectives)
- [Technology Stack](#technology-stack)
- [Features](#features)
- [Backend API](#backend-api)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Application Modules](#application-modules)
- [Progressive Web App (PWA)](#progressive-web-app-pwa)
- [Screenshots](#screenshots)
- [License](#license)

---

## Overview

**Ritel DotNet** is a Progressive Web Application (PWA) built with Blazor WebAssembly that provides a complete retail management solution for small and medium-sized businesses. The application offers customer management, product inventory management, transaction processing, reporting, and role-based authentication.

The project aims to demonstrate modern .NET frontend development practices using Blazor WebAssembly, Tailwind CSS, and Progressive Web App technologies while delivering practical business functionality.

---

## Objectives

The main goals of Ritel DotNet are:

- ✅ Simplify daily retail operations
- ✅ Improve transaction efficiency
- ✅ Provide secure role-based access
- ✅ Support mobile and desktop devices
- ✅ Deliver a fast and responsive user experience
- ✅ Demonstrate modern Blazor WebAssembly application architecture
- ✅ Enable offline-capable Progressive Web App functionality

---

## Technology Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **.NET** | 11.0.100-preview | Framework |
| **Blazor WebAssembly** | 11.0.100-preview | UI Framework |
| **Tailwind CSS** | 4.x | Styling |
| **Heroicons** | Latest | Icons |
| **SweetAlert2** | Latest | Notifications |

### Progressive Web App
- Service Workers
- Manifest.json
- Offline Support
- Installable Application

### Build Tools
- **.NET CLI** - Build and run commands
- **MSBuild** - Project compilation

---

## Features

### 🔐 Multi-Role Authentication

Supports two user roles:

| Role | Access Level |
|------|-------------|
| **Admin** | Full access to all features |
| **Cashier** | Limited access (no product management) |

**Features:**
- Secure Login
- Role-Based Route Protection
- Session Management (localStorage)
- Protected Pages

---

### 📊 Dashboard

Real-time business statistics displayed on the dashboard:

- Total Customers
- Total Products
- Total Transactions
- Total Revenue

---

### 👥 Customer Management (Admin & Cashier)

**Features:**
- ➕ Create Customer
- 👁️ View Customer
- ✏️ Update Customer
- 🗑️ Delete Customer
- 🔍 Customer Search (by name, code, phone)
- 📄 Pagination (10 records per page)
- 📊 Export to Excel
- ✅ Form Validation

---

### 📦 Product Management (Admin Only)

**Features:**
- ➕ Create Product
- 👁️ View Product
- ✏️ Update Product
- 🗑️ Delete Product
- 🔍 Product Search
- 📄 Pagination
- 📊 Export to Excel

**Pricing Types:**

| Code | Type | Discount |
|------|------|----------|
| R | Regular | 0% |
| SW | Special Weekday | 25% |
| D | Discount | 35% |

---

### 🛒 Transaction Management (Admin & Cashier)

**Features:**
- 👤 Select Customer
- 📦 Add Multiple Products
- 🛍️ Shopping Cart
- 🔄 Quantity Update
- 💰 Automatic Total Calculation
- ✅ Stock Validation
- 💳 Multiple Payment Methods

**Payment Methods:**
- 💵 Cash
- 📱 QRIS
- 🏦 Bank Transfer

---

### 📜 Transaction History (Admin & Cashier)

**Features:**
- 👁️ View Transaction Records
- 🔍 Search Transactions
- 📄 Pagination
- 📊 Export to Excel

---

### 📱 Progressive Web App (PWA)

**Features:**
- 💻 Installable on Desktop
- 📱 Installable on Mobile Devices
- 📡 Offline Support
- ⚙️ Service Workers
- 📋 Manifest Configuration
- 🎨 Custom "R" Application Icon

---

### 🎨 Modern UI/UX

**Features:**
- 📱 Responsive Design
- 📲 Mobile Friendly
- 🎨 Tailwind CSS Styling
- ⏳ Loading Spinner
- 🔔 SweetAlert2 Notifications
- 🖼️ Heroicons

---

## Backend API

This application is designed to work with a **Golang REST API** backend for data management, authentication, and database operations.

To connect this frontend application to the backend service, please refer to the following repository:

### 🔗 Backend API Repository:
[https://github.com/EbenEzerManurung/API_GOLANG](https://github.com/EbenEzerManurung/API_GOLANG)

The Golang API provides:
- Database connectivity
- Authentication services
- Customer management
- Product management
- Transaction processing
- Other business-related operations

> **Note:** Make sure the backend API is running before starting this application.

---

## Installation

### Prerequisites

- [.NET 11.0.100-preview SDK](https://dotnet.microsoft.com/en-us/download)
- [Git](https://git-scm.com/)
- Backend API running (see above)


## Installation

Clone the repository:

```bash
git clone https://github.com/EbenEzerManurung/dotnet-ritel.git
```
Navigate to the project directory:

```bash
cd dotnet-ritel
```

Restore dependencies:

```bash
dotnet restore
```

Build the application:
```bash
dotnet build
```

Run the application
```bash
dotnet build
```

screenshots:
# \# Lighthouse

# <img width="907" height="219" alt="image" src="https://github.com/user-attachments/assets/9a9e2e05-2a78-4a6a-be9a-45f120b8dba1" />



# \# Dashboard

# <img width="1917" height="841" alt="image" src="https://github.com/user-attachments/assets/05236e4a-5e4a-4061-a329-8de6a65b8ae0" />


<img width="1918" height="874" alt="image" src="https://github.com/user-attachments/assets/131a95e6-83db-4ff0-b540-e28823e9367e" />


# \# Customer
<img width="1915" height="949" alt="image" src="https://github.com/user-attachments/assets/e2885752-9936-4cab-aec5-80317367a349" />


# \# Produk
<img width="1915" height="930" alt="image" src="https://github.com/user-attachments/assets/ec90db87-6099-43b6-a569-d2f90290c8f1" />

# \# Transaksi
<img width="1912" height="954" alt="image" src="https://github.com/user-attachments/assets/7c2e4326-5d02-4a88-b8f1-f413b3362fdb" />


# \# Riwayat Transaksi (Transaction history)
<img width="1888" height="931" alt="image" src="https://github.com/user-attachments/assets/ef2cfebc-2b13-4228-86b7-b786efbc2feb" />



```



