<?php

    $DBServerAddress="localhost";
    $DBUser="db_user";
    $DBPass="db_password";
    $DBName="listen_db";
    $certificate_path='';

    $con = mysqli_init();
    mysqli_ssl_set($con,NULL,NULL, $certificate_path, NULL, NULL);
    mysqli_real_connect($con, $DBServerAddress, $DBUser, $DBPass, $DBName, 3306, MYSQLI_CLIENT_SSL);


$sql_text = $_POST['sql_text'];
$sql_statements = explode(';', $sql_text); // セミコロンで分割

$prefix = 'RZqaU4&FxrB(je&W*uD68NQE_HM&2tzGJPGvDrBMAnzX3S2jx|VdUZ-kZGrH3fn_F9kRzTQtZs~mQkJ-'; // チェックする文字列

// 先頭要素の前後の空白を除去してチェック
$first = trim($sql_statements[0]);

if (stripos($first, $prefix) !== 0) 
{
    exit();
} else {
    // 含まれていれば先頭の要素を削除
    array_shift($sql_statements);
}

$today = date("Y-m-d");

foreach ($sql_statements as $sql_query) 
{
    $pattern1 = '/Number \d+\. Look at the picture marked number \d+ in your test book\./i';
    $pattern2 = '/Questions \d+ through \d+ refer to the following conversation\./i';
    $pattern3 = '/Questions \d+ through \d+ refer to the following (advertisement|telephone message|podcast|tour information|announcement|speech|excerpt from a meeting(?: and graph)?|instructions and schedule)\./i';

    if (preg_match_all($pattern1, $sql_query, $matches)) 
    {
        continue;
    }
    
    if (preg_match_all($pattern2, $sql_query, $matches)) 
    {
        continue;
    }

    if (preg_match_all($pattern3, $sql_query, $matches)) 
    {
        continue;
    }


    $sql_query = trim($sql_query);
    $sql_query = str_replace("★★★", $today, $sql_query);
    
    if ($sql_query) 
    {
        if ($con->query($sql_query) === TRUE)
        {
            echo "Query succeeded: $sql_query\n";
        }
        else 
        {
            echo "Error: " . $con->error . " in query: $sql_query\n";
        }
     }
}

$con->close();
?>
