<?php
// Exercise 1 solution (JSON version)
$studentsFile = __DIR__ . '/students.json';
$message = '';
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $student_id = trim($_POST['student_id']);
    $name = trim($_POST['name']);
    $group = trim($_POST['group']);

    if ($student_id === '' || $name === '' || $group === '') {
        $errors[] = "All fields are required.";
    }

    if (empty($errors)) {
        $students = [];
        if (file_exists($studentsFile)) {
            $students = json_decode(file_get_contents($studentsFile), true) ?? [];
        }

        $students[] = [
            'student_id' => $student_id,
            'name' => $name,
            'group' => $group
        ];

        file_put_contents($studentsFile, json_encode($students, JSON_PRETTY_PRINT));
        $message = "Student added.";
    }
}
?>
<html><body>
<h2>Add student</h2>
<?= $message ?>
<form method="POST">
ID: <input name="student_id"><br>
Name: <input name="name"><br>
Group: <input name="group"><br>
<button>Add</button>
</form>
</body></html>