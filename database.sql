CREATE DATABASE IF NOT EXISTS finanzas_db;

USE finanzas_db;

-- =========================
-- TABLA USUARIO
-- =========================

CREATE TABLE IF NOT EXISTS Usuario (
    idUsuario INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nivelFinanciero VARCHAR(50)
);

-- =========================
-- TABLA CATEGORIA
-- =========================

CREATE TABLE IF NOT EXISTS Categoria (
    idCategoria INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100),
    tipo VARCHAR(50)
);

-- =========================
-- TABLA TRANSACCION
-- =========================

CREATE TABLE IF NOT EXISTS Transaccion (
    idTransaccion INT PRIMARY KEY AUTO_INCREMENT,
    fecha DATE,
    monto DECIMAL(10,2),
    tipo VARCHAR(50),
    descripcion TEXT,
    idUsuario INT,
    idCategoria INT,

    FOREIGN KEY (idUsuario)
    REFERENCES Usuario(idUsuario),

    FOREIGN KEY (idCategoria)
    REFERENCES Categoria(idCategoria)
);

-- =========================
-- CATEGORIAS INICIALES
-- =========================

INSERT INTO Categoria(nombre, tipo)
VALUES
('Comida', 'gasto'),
('Transporte', 'gasto'),
('Entretenimiento', 'gasto'),
('Salario', 'ingreso'),
('Freelance', 'ingreso');