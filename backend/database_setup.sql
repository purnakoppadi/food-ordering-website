-- =============================================
-- 🗄️ database_setup.sql
-- =============================================
-- Run this SQL in phpMyAdmin (XAMPP) to create
-- your database and all the tables.
-- 
-- HOW TO RUN:
-- 1. Open XAMPP Control Panel
-- 2. Start "Apache" and "MySQL"
-- 3. Click "Admin" next to MySQL (opens phpMyAdmin)
-- 4. Click "SQL" tab at the top
-- 5. Paste this entire script and click "Go"
-- =============================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS food_ordering_db;

-- Step 2: Switch to our database
USE food_ordering_db;

-- =============================================
-- TABLE 1: users
-- =============================================
-- Stores all registered users (customers + admins)
-- The 'role' column decides if someone is a regular
-- user or an admin who can manage food items.
-- =============================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================================
-- TABLE 2: food_items
-- =============================================
-- Stores all the food items that appear on the menu.
-- Each item has a name, description, price, image,
-- category (like Pizza, Burger, etc.), and whether
-- it's currently available or not.
-- =============================================
CREATE TABLE IF NOT EXISTS food_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(500) DEFAULT '',
    category VARCHAR(50) NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================================
-- TABLE 3: cart
-- =============================================
-- Stores items that users have added to their cart.
-- Each row = one food item in one user's cart.
-- 'quantity' tracks how many of that item they want.
-- =============================================
CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    food_item_id INT NOT NULL,
    quantity INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (food_item_id) REFERENCES food_items(id) ON DELETE CASCADE
);

-- =============================================
-- TABLE 4: orders
-- =============================================
-- When a user "places an order", their cart items
-- move here. Tracks the total price and order status.
-- Status flow: pending → preparing → delivered
-- (or → cancelled)
-- =============================================
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'preparing', 'delivered', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =============================================
-- TABLE 5: order_items
-- =============================================
-- Each order can have MULTIPLE food items.
-- This table stores which items were in each order,
-- how many, and the price at the time of ordering.
-- (We save the price here because food prices can
-- change later, but the order price should stay fixed!)
-- =============================================
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    food_item_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (food_item_id) REFERENCES food_items(id) ON DELETE CASCADE
);

-- =============================================
-- 🍕 SAMPLE DATA: Insert some food items
-- =============================================
-- These are sample food items so your menu isn't
-- empty when you first run the app!
-- =============================================
INSERT INTO food_items (name, description, price, image_url, category, is_available) VALUES
('Margherita Pizza', 'Classic pizza with fresh mozzarella, tomatoes, and basil on a crispy crust', 299.00, 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400', 'Pizza', TRUE),
('Pepperoni Pizza', 'Loaded with spicy pepperoni slices and melted mozzarella cheese', 349.00, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', 'Pizza', TRUE),
('Veggie Supreme Pizza', 'Topped with bell peppers, mushrooms, olives, onions, and corn', 329.00, 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400', 'Pizza', TRUE),

('Classic Burger', 'Juicy beef patty with lettuce, tomato, cheese, and special sauce', 199.00, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', 'Burger', TRUE),
('Chicken Burger', 'Crispy fried chicken fillet with coleslaw and mayo', 229.00, 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400', 'Burger', TRUE),
('Double Cheese Burger', 'Two beef patties with double cheese, pickles, and BBQ sauce', 279.00, 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400', 'Burger', TRUE),

('Butter Chicken', 'Tender chicken pieces in a rich, creamy tomato-butter gravy', 349.00, 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400', 'Indian', TRUE),
('Paneer Tikka', 'Marinated cottage cheese cubes grilled to perfection with spices', 279.00, 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400', 'Indian', TRUE),
('Biryani', 'Fragrant basmati rice layered with spiced meat and aromatic herbs', 299.00, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', 'Indian', TRUE),

('Chocolate Shake', 'Rich and creamy chocolate milkshake topped with whipped cream', 149.00, 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400', 'Drinks', TRUE),
('Mango Smoothie', 'Fresh mango blended with yogurt and a touch of honey', 129.00, 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400', 'Drinks', TRUE),
('Cold Coffee', 'Chilled coffee blended with milk and ice cream', 139.00, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', 'Drinks', TRUE),

('French Fries', 'Crispy golden fries seasoned with salt and served with ketchup', 99.00, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400', 'Snacks', TRUE),
('Chicken Wings', 'Spicy buffalo chicken wings served with ranch dipping sauce', 249.00, 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400', 'Snacks', TRUE),
('Garlic Bread', 'Toasted bread with garlic butter and herbs, served with marinara', 129.00, 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=400', 'Snacks', TRUE);

-- =============================================
-- 👤 SAMPLE ADMIN USER
-- =============================================
-- Password: admin123 (hashed with bcrypt)
-- You can login with: admin@foodie.com / admin123
-- =============================================
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@foodie.com', '$2a$10$XQCg1z4YL1BO5fDxKJm.UOZBt1sPKNHvpwRehBPXE2kRt0utS6EXi', 'admin');

-- =============================================
-- ✅ DONE! Your database is ready!
-- You should see: food_ordering_db with 5 tables
-- and 15 sample food items + 1 admin user.
-- =============================================
