<?php
session_start();
header('Content-Type: application/json');

$action = $_GET['action'] ?? '';

// === REGISTER ENDPOINT ===
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $action === 'register') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    // Validasi data wajib
    $required = ['npm', 'password', 'name', 'email'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            echo json_encode(['success' => false, 'message' => "Field $field wajib diisi"]);
            exit;
        }
    }
    
    // Validasi NPM (minimal 10 karakter)
    if (strlen($data['npm']) < 10) {
        echo json_encode(['success' => false, 'message' => 'NPM minimal 10 karakter']);
        exit;
    }
    
    // Validasi email
    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Format email tidak valid']);
        exit;
    }
    
    // Validasi password
    if (strlen($data['password']) < 8) {
        echo json_encode(['success' => false, 'message' => 'Password minimal 8 karakter']);
        exit;
    }
    
    // Koneksi database (gunakan connection.php)
    require_once 'connection.php';
    
    try {
        // Cek NPM sudah terdaftar
        $checkNpm = $conn->prepare("SELECT npm FROM users WHERE npm = ?");
        $checkNpm->bind_param("s", $data['npm']);
        $checkNpm->execute();
        $checkNpm->store_result();
        
        if ($checkNpm->num_rows > 0) {
            echo json_encode(['success' => false, 'message' => 'NPM sudah terdaftar']);
            exit;
        }
        $checkNpm->close();
        
        // Cek email sudah terdaftar
        $checkEmail = $conn->prepare("SELECT email FROM users WHERE email = ?");
        $checkEmail->bind_param("s", $data['email']);
        $checkEmail->execute();
        $checkEmail->store_result();
        
        if ($checkEmail->num_rows > 0) {
            echo json_encode(['success' => false, 'message' => 'Email sudah terdaftar']);
            exit;
        }
        $checkEmail->close();
        
        // Hash password
        $hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);
        
        // Insert data user
        $stmt = $conn->prepare("INSERT INTO users (npm, password, name, email, phone, education, experience, newsletter, role) 
                               VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'user')");
        
        // Handle null values
        $phone = $data['phone'] ?? null;
        $education = $data['education'] ?? null;
        $experience = $data['experience'] ?? null;
        $newsletter = isset($data['newsletter']) ? 1 : 0;
        
        $stmt->bind_param("sssssssi", 
            $data['npm'],
            $hashedPassword,
            $data['name'],
            $data['email'],
            $phone,
            $education,
            $experience,
            $newsletter
        );
        
        if ($stmt->execute()) {
            // Auto login setelah register
            $_SESSION['user'] = [
                'id' => $conn->insert_id,
                'npm' => $data['npm'],
                'name' => $data['name'],
                'email' => $data['email'],
                'phone' => $phone,
                'education' => $education,
                'experience' => $experience,
                'role' => 'user'
            ];
            
            echo json_encode([
                'success' => true,
                'message' => 'Registrasi berhasil!',
                'user' => $_SESSION['user']
            ]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Gagal menyimpan data']);
        }
        
        $stmt->close();
        $conn->close();
        
    } catch (Exception $e) {
        echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
    }
    
    exit;
}

// === LOGIN ENDPOINT (YANG SUDAH ADA) ===
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $action === 'login') {
    // ... kode login yang sudah ada ...
}

// === LOGOUT ===
elseif ($action === 'logout') {
    // ... kode logout yang sudah ada ...
}

// === CHECK SESSION ===
elseif ($action === 'check') {
    // ... kode check session yang sudah ada ...
}