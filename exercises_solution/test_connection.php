<?php
require "db_connect.php";
$conn = getConnection();
echo $conn ? "Connection successful" : "Connection failed";