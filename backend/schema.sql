CREATE DATABASE IF NOT EXISTS task_10_food_order_history;
USE task_10_food_order_history;

CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_code VARCHAR(30) NOT NULL,
  date DATE NOT NULL,
  total_price DECIMAL(10,2) NOT NULL
);

INSERT INTO orders (order_code, date, total_price) VALUES
('FD-9021', '2026-03-11', 24.90),
('FD-9022', '2026-03-13', 31.40),
('FD-9023', '2026-03-16', 18.75);
