<?php

    $DBServerAddress="localhost";
    $DBUser="db_user";
    $DBPass="db_password";
    $DBName="listen_db";
    $certificate_path='';

    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    $text_name = $data['text_name'];
    $text_section = $data['text_section'];
    $faildData_flg = $data['faildData_flg'];
    
    $con = mysqli_init();
    mysqli_ssl_set($con,NULL,NULL, $certificate_path, NULL, NULL);
    mysqli_real_connect($con, $DBServerAddress, $DBUser, $DBPass, $DBName, 3306, MYSQLI_CLIENT_SSL);
    
    $current_date=date("Y-m-d");
    if($faildData_flg == 1)
    {
    	$tomorrow_date=date("Y-m-d", strtotime("tomorrow"));
	    $stmt = $con->prepare('SELECT * FROM listening_dictation where text_name = ? and text_section= ? and testing_date= ? and faild_flg=1 and forgetting_curve_date= 1 order by testing_date,id limit 1');
	    $stmt->bind_param( 'sss', $text_name, $text_section,$tomorrow_date);
    }
    else
    {
	    $stmt = $con->prepare('SELECT * FROM listening_dictation where text_name = ? and text_section= ? and testing_date<= ?  order by testing_date,id limit 1');
	    $stmt->bind_param( 'sss', $text_name, $text_section,$current_date);
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    $data =$result->fetch_all(MYSQLI_ASSOC);
    
    mysqli_close($con);


header('Content-Type: application/json');
echo json_encode($data);

?>
