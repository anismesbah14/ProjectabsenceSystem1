<?php
require "db_connect.php";
$conn = getConnection();
$s=$conn->query("SELECT * FROM students")->fetchAll(PDO::FETCH_ASSOC);
foreach($s as $x){
 echo $x['id']." ".$x['fullname']." <a href='update_student.php?id=".$x['id']."'>Edit</a> <a href='delete_student.php?id=".$x['id']."'>Delete</a><br>";
}