## 🛠️ Local Installation & Setup

### 1. Clone this repository

```bash
git clone https://github.com/your-username/wms-backend.git
cd wms-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables Configuration

Create a `.env` file in the root directory:

```env
PORT=3000
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/wms_db?schema=public"
```

### 4. Run Database Migration

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Start the Server

```bash
npm run dev
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|----------|----------|----------|
| GET | `/api/health` | Check server health status |
| POST | `/api/warehouses` | Register a new warehouse location |
| GET | `/api/warehouses` | Retrieve a list of all warehouses |
| POST | `/api/products` | Register a new product catalog (SKU) |
| POST | `/api/inventory/inbound` | Process incoming goods & increment stock |
| POST | `/api/inventory/outbound` | Process order dispatch & decrement stock |
| GET | `/api/inventory` | Check available stock across all locations |

---

Developed by **Nasyith Nabhan** as a practical implementation of industry-standard backend architecture.
