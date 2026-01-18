# MongoDB Setup Instructions for DE1 Academy

## Steps to Configure MongoDB:

### 1. Create a MongoDB Atlas Account (Free Tier)
- Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Sign up for a free account
- Create a new cluster (M0 Free tier is sufficient)

### 2. Get Your Connection String
- Click "Connect" on your cluster
- Choose "Connect your application"
- Copy the connection string (it looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

### 3. Update .env File
Replace the `DATABASE_URL` in your `.env` file with your MongoDB connection string:
```
DATABASE_URL="mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/de1_academy?retryWrites=true&w=majority"
```

**Important:** 
- Replace `YOUR_USERNAME` with your MongoDB username
- Replace `YOUR_PASSWORD` with your MongoDB password
- Replace `YOUR_CLUSTER` with your cluster name
- The database name is `de1_academy` (you can change this if needed)

### 4. Whitelist Your IP Address
- In MongoDB Atlas, go to "Network Access"
- Click "Add IP Address"
- Either add your current IP or click "Allow Access from Anywhere" (0.0.0.0/0) for development

### 5. Generate Prisma Client
Run this command to generate the Prisma client for MongoDB:
```bash
npx prisma generate
```

### 6. Push Schema to MongoDB
Run this command to create the collections in MongoDB:
```bash
npx prisma db push
```

### 7. Restart Your Development Server
```bash
npm run dev
```

## Important Changes Made:

1. **Schema Changes:**
   - Changed provider from `sqlite` to `mongodb`
   - Changed ID type from `Int` to `String` with `@db.ObjectId`
   - Added `@unique` constraint to phone field to prevent duplicates
   - Updated ID generation to use MongoDB's `auto()` function

2. **API Updates:**
   - Updated verify-promo route to work with MongoDB ObjectId strings
   - Removed integer parsing logic (MongoDB uses string IDs)

3. **Promo Code Format:**
   - Promo codes will now be in format: `DE1-{MongoDB ObjectId}`
   - Example: `DE1-65a7f8b9c1234567890abcde`

## Verification:
After setup, test the connection by:
1. Creating a new booking
2. Checking MongoDB Atlas to see if the data appears in the `Booking` collection
3. Testing the promo code verification

## Troubleshooting:
- If you get connection errors, check your IP whitelist in MongoDB Atlas
- Ensure your password doesn't contain special characters that need URL encoding
- Check that the database name in the connection string matches your schema
