CREATE DATABASE IF NOT EXISTS pharmacare_db;
USE pharmacare_db;

CREATE TABLE IF NOT EXISTS medicines (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    brand VARCHAR(100),
    category VARCHAR(60),
    price DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL
);

INSERT INTO medicines (name, brand, category, price, stock) VALUES
('Paracetamol 500mg', 'PharmaLabs UK', 'Tablets', 3.00, 85),
('Vitamin C 1000mg', 'NutriLife Labs', 'Vitamins', 5.00, 60),
('Cough Syrup 100ml', 'ReliefCare', 'Syrups', 4.00, 42);
