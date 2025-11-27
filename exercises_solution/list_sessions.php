<?php
require "db_connect.php";
$conn=getConnection();
$s=$conn->query("SELECT * FROM attendance_sessions")->fetchAll(PDO::FETCH_ASSOC);
foreach($s as $x){
 echo "{$x['id']} {$x['course_id']} {$x['group_id']} {$x['date']} {$x['opened_by']} {$x['status']}<br>";
}