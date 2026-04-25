# Test Credentials

## 🔐 Login Credentials

### 👑 Admin Account
- **Email:** `admin@luxuryphhotel.com`
- **Password:** `password123`
- **Role:** Admin
- **Access:** Full admin dashboard with booking management

### 👤 Customer Account 1 (John Smith)
- **Email:** `john.smith@example.com`
- **Password:** `password123`
- **Role:** Guest
- **Bookings:** 
  - 1 Confirmed booking (Deluxe Suite, 6 nights)
  - 1 Pending booking (Presidential Suite, 3 nights)

### 👤 Customer Account 2 (Sarah Johnson)
- **Email:** `sarah.johnson@example.com`
- **Password:** `password123`
- **Role:** Guest
- **Bookings:**
  - 1 Completed booking (Executive Room, 3 nights)
  - 1 Confirmed booking (Ocean View Suite, 5 nights)
- **Reviews:** 1 review posted

## 🚀 How to Seed Test Data

Run the following command to populate the database with test users, bookings, and reviews:

```bash
cd server
npm run seed:all
```

Or run them separately:

```bash
# Seed rooms first (if not already done)
npm run seed

# Then seed users, bookings, and reviews
npm run seed:users
```

## 📝 Test Data Includes

- ✅ 1 Admin user
- ✅ 2 Customer users
- ✅ 4 Sample bookings (confirmed, pending, completed)
- ✅ 3 Sample reviews

## 🧪 Testing Scenarios

### Admin Dashboard Testing
1. Login as `admin@luxuryphhotel.com`
2. Navigate to Admin Dashboard
3. View all bookings
4. Update booking statuses
5. View statistics

### Customer Dashboard Testing
1. Login as `john.smith@example.com` or `sarah.johnson@example.com`
2. Navigate to "My Bookings" (Dashboard)
3. View your reservations
4. Cancel a pending booking
5. View booking details

### Booking Flow Testing
1. Login as a customer
2. Browse rooms
3. Make a new booking
4. View it in your dashboard
5. Check availability

### Review Testing
1. Login as a customer
2. View rooms with reviews
3. Submit a new review (if implemented)

## ⚠️ Important Notes

- All test accounts use the same password: `password123`
- Bookings are linked to existing rooms (make sure rooms are seeded first)
- Some bookings have past dates (completed) and future dates (upcoming)
- Payment information is stored but not processed (payment gateway not integrated)

