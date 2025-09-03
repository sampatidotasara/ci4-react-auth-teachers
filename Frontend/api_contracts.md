# API Contracts – CI4 React Auth Teachers

Base URL: `http://localhost:8080/api`

---

## 1. Authentication

### 1.1 Register User
**POST** `/register`

**Request**
```json
{
  "email": "jane@uni.edu",
  "first_name": "Jane",
  "last_name": "Doe",
  "password": "secret123"
}
