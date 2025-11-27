<?php
require "db_connect.php";
$conn=getConnection();
$id=$_GET['id'];
$st=$conn->query("SELECT * FROM students WHERE id=$id")->fetch();
if($_POST){
 $u=$conn->prepare("UPDATE students SET fullname=?, matricule=?, group_id=? WHERE id=?");
 $u->execute([$_POST['fullname'],$_POST['matricule'],$_POST['group_id'],$id]);
 echo "Updated";
}
?>
<form method="POST">
Name<input name="fullname" value="<?= $st['fullname'] ?>"><br>
Matricule<input name="matricule" value="<?= $st['matricule'] ?>"><br>
Group<input name="group_id" value="<?= $st['group_id'] ?>"><br>
<button>Save</button></form>