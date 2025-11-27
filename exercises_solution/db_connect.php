<?php
function getConnection() {
    $c = require __DIR__ . '/config.php';
    $dsn = "mysql:host={$c['host']};dbname={$c['database']};charset=utf8";
    try {
        $pdo = new PDO($dsn, $c['username'], $c['password']);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        return $pdo;
    } catch (PDOException $e) {
        file_put_contents(__DIR__.'/db_errors.log', $e->getMessage()."\n", FILE_APPEND);
        return false;
    }
}