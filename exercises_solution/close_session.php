<?php
require "db_connect.php";
$conn=getConnection();
if($_POST){
 $stmt=$conn->prepare("UPDATE attendance_sessions SET status='closed' WHERE id=?");
 $stmt->execute([$_POST['session_id']]);
 echo "Session closed";
}
?>
<form method="POST">
Session ID<input name="session_id"><br>
<button>Close</button>
</form>