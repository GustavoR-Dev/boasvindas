<?php

define('DB_HOST', 'localhost');
define('DB_NAME', 'u507740973_boas_vindas');
define('DB_USER', 'u507740973_gustavo');
define('DB_PASS', 'C@co2612');
define('DB_CHARSET', 'utf8mb4');

function get_db_connection(): mysqli {
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    $conn->set_charset(DB_CHARSET);

    return $conn;
}