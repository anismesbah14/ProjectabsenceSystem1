<?php
require "db_connect.php";
$conn = getConnection();
if ($_POST) {
 $stmt=$conn->prepare("INSERT INTO students(fullname,matricule,group_id) VALUES (?,?,?)");
 $stmt->execute([$_POST['fullname'],$_POST['matricule'],$_POST['group_id']]);
 echo "Student added";
}
?>
<form method="POST">
Name<input name="fullname"><br>
Matricule<input name="matricule"><br>
Group<input name="group_id"><br>
<button>Add</button>
</form>