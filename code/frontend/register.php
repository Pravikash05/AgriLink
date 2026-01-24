<?php
// Database connection details
$host = 'localhost'; // or your server if remote
$dbusername = 'root'; // MySQL username (default for local servers is root)
$dbpassword = ''; // MySQL password (leave empty for default local setup)
$dbname = 'project'; // The database name (make sure it exists)

$conn = new mysqli($host, $dbusername, $dbpassword, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Check if form is submitted
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Get form data
    $fullname = $_POST['uname1'];
    $username = $_POST['username'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $password = $_POST['upswd1'];
    $confirm_password = $_POST['upswd2'];
    $gender = $_POST['gender'];

    // Check if passwords match
    if ($password !== $confirm_password) {
        echo "<script>alert('Passwords do not match.');</script>";
        exit();
    }

    // Hash the password for security
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    // Check if username or email already exists
    $check_query = "SELECT * FROM useragri WHERE username = ? OR email = ?";
    $stmt = $conn->prepare($check_query);
    $stmt->bind_param("ss", $username, $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        echo "<script>alert('Username or Email already exists.');</script>";
        exit();
    }

    // Insert user data into the database
    $insert_query = "INSERT INTO useragri (fullname, username, email, phone, password, gender) VALUES (?, ?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($insert_query);
    $stmt->bind_param("ssssss", $fullname, $username, $email, $phone, $hashed_password, $gender);

    if ($stmt->execute()) {
        // Redirect to login page on success
        echo "<script>alert('Registration successful! You can now log in.'); window.location.href = 'login.html';</script>";
    } else {
        echo "<script>alert('Error during registration. Please try again.');</script>";
    }

    // Close statement and connection
    $stmt->close();
    $conn->close();
}
?>
