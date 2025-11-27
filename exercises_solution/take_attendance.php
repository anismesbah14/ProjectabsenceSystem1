<?php
$studentsFile = __DIR__ . '/students.json';
$date = date("Y-m-d");
$attendanceFile = __DIR__ . "/attendance_$date.json";
$message = '';
$errors = [];

$students = json_decode(file_get_contents($studentsFile), true);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (file_exists($attendanceFile)) {
        $errors[] = "Attendance for today has already been taken.";
    } else {
        $attendance = [];
        foreach ($students as $stu) {
            $id = $stu['student_id'];
            $status = $_POST['status'][$id] ?? "absent";
            $attendance[] = ["student_id" => $id, "status" => $status];
        }
        file_put_contents($attendanceFile, json_encode($attendance, JSON_PRETTY_PRINT));
        $message = "Attendance saved.";
    }
}
?>
<html><body>
<h2>Attendance <?= $date ?></h2>
<?= $message ?>
<?php foreach($errors as $e) echo "<p>$e</p>"; ?>
<form method="POST">
<?php foreach($students as $s): ?>
<?= $s['student_id']." ".$s['name'] ?> 
<label><input type="radio" name="status[<?= $s['student_id'] ?>]" value="present" checked>Present</label>
<label><input type="radio" name="status[<?= $s['student_id'] ?>]" value="absent">Absent</label><br>
<?php endforeach; ?>
<button>Save</button>
</form>
</body></html>