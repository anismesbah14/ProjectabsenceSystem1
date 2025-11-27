<?php
require "db_connect.php";
$conn=getConnection();
$id=$_GET['id'];
$conn->query("DELETE FROM students WHERE id=$id");
header("Location: list_students.php");