CREATE DATABASE ecojuntas;
USE ecojuntas;

CREATE TABLE login(
	id INT  AUTO_INCREMENT PRIMARY KEY,
	correo_electronico VARCHAR(10) NOT NULL,
	contraseña VARCHAR(6) NOT NULL
);

CREATE TABLE usuario(
	id INT AUTO_INCREMENT PRIMARY KEY,
	nombre VARCHAR(20) NOT NULL,
	segundo_nombre VARCHAR(20),
	apellido_paterno VARCHAR(20) NOT NULL,
	apellido_materno VARCHAR(20) NOT NULL,
	rol VARCHAR(20) NOT NULL,
	dni INT NOT NULL,
	telefono INT
);

CREATE TABLE novedades(
	id INT AUTO_INCREMENT PRIMARY KEY,
	titulo VARCHAR(20) NOT NULL,
	descripcion VARCHAR(100) NOT NULL,
	fecha_publicado DATE NOT NULL,
	fecha_finalizado DATE NOT NULL
);

CREATE TABLE licencia(
	id INT AUTO_INCREMENT UNIQUE NOT NULL PRIMARY KEY,
	apellidos VARCHAR(20) NOT NULL,
	nombres VARCHAR(40) NOT NULL,
	numero_licencia VARCHAR(9),
	clase CHAR(1) NOT NULL,
	categoria VARCHAR(10) NOT NULL,
	fecha_expedicion DATE NOT NULL,
	fecha_revalidacion DATE NOT NULL
);


