<?php
    $DBServerAddress="localhost";
    $DBUser="db_user";
    $DBPass="db_password";
    $DBName="listen_db";
    $certificate_path='';

    $con = mysqli_init();
    mysqli_ssl_set($con,NULL,NULL, $certificate_path, NULL, NULL);
    mysqli_real_connect($con, $DBServerAddress, $DBUser, $DBPass, $DBName, 3306, MYSQLI_CLIENT_SSL);


    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    // 値を取り出す（適宜サニタイズ・バリデーション推奨）
    $id = $data['id'];
    $testing_date = $data['testing_date'];
    $forgetting_curve_date = $data['forgetting_curve_date'];
    $faild_flg = $data['faild_flg'];
    
    $sql = "UPDATE listening_dictation SET testing_date=?, forgetting_curve_date=?,faild_flg=? WHERE id=? ";
    $stmt= $con->prepare($sql);
    $stmt->bind_param("ssss",$testing_date,$forget_curve_value,$faild_flg,$id);
    $stmt->execute();

?>
