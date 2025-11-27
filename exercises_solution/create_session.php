<?php
require "db_connect.php";
$conn=getConnection();
if($_POST){
 $stmt=$conn->prepare("INSERT INTO attendance_sessions(course_id,group_id,date,opened_by,status)
 VALUES(?,?,CURDATE(),?,'open')");
 $stmt->execute([$_POST['course_id'],$_POST['group_id'],$_POST['professor_id']]);
 echo "Session created ID=".$conn->lastInsertId();
}
?>
<form method="POST">
Course<input name="course_id"><br>
Group<input name="group_id"><br>
Professor<input name="professor_id"><br>
<button>Create</button>
</form>