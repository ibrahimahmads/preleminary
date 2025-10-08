CREATE TABLE karyawan(
	id SERIAL PRIMARY KEY,
	nama VARCHAR(50),
	email VARCHAR(50),
	tanggal_bergabung DATE DEFAULT CURRENT_DATE
);

CREATE TABLE absensi(
	id SERIAL PRIMARY KEY,
	karyawan_id INTEGER REFERENCES karyawan(id),
	tanggal DATE DEFAULT CURRENT_DATE,
	status_hadir VARCHAR(50) DEFAULT 'tidak_hadir'
)

INSERT INTO karyawan (nama,email) VALUES
('ibrahim','ibrahim@email.com'),
('ahmad','ahmad@email.com'),
('ratna','ratna@email.com');

INSERT INTO absensi (karyawan_id, tanggal, status_hadir) VALUES
('1', '2025-10-09', 'hadir'),
('2', '2025-11-09', 'hadir'),
('2', '2025-09-29', 'hadir'),
('1', '2025-11-19', 'hadir'),
('2', '2025-11-20', 'hadir');