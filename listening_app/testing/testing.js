let currentData = null;
var punctuation_chars = /[\$\uFFE5\^\+=`~<>{}\[\]|\u3000-\u303F!-#%-\x2A,-/:;\x3F@\x5B-\x5D_\x7B}\u00A1\u00A7\u00AB\u00B6\u00B7\u00BB\u00BF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u0AF0\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166D\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E3B\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]+/g;

var today = new Date();
 
var year = today.getFullYear();
var month = today.getMonth() + 1;
var date = today.getDate();


window.onload = nextAudio;

async function nextAudio() 
{
    if(currentData != null)
    {
       await postResult();
    }

    document.getElementById("failed_checkbox").checked=false;
	const text_name = localStorage.getItem('text_name');
	const text_section = localStorage.getItem('text_section');

	// POST用データを構成
	const postData = {
	    text_name: text_name,
	    text_section: text_section,
	    faildData_flg:0
	    
	};

  const response=await fetch('../php/get_next_program.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(postData)
    });

  const data = await response.json();
  console.log(data);
  currentData = data[0];
  console.log(currentData);

  const filename = currentData.file_path;
  const start = currentData.start_time;
  const end = currentData.end_time;
  
  const audio = document.getElementById('player');
  audio.src = `${filename}#t=${start},${end}`;
  
  document.getElementById('answer').value = '';
  document.getElementById('result').innerHTML = '';
}


function playSegment() 
{
  const audio = document.getElementById('player');

  const start = currentData.start_time;
  const end = currentData.end_time;

  audio.pause();               // 停止してから
  audio.currentTime = start; // 開始位置にジャンプ

  // 再生終了処理（既存のイベントを解除）
  audio.onended = null;
  clearInterval(audio._segmentTimer);

  audio.play().then(() => {
    // 定期的に再生位置を監視して、指定範囲を超えたら停止
    audio._segmentTimer = setInterval(() => {
      if (audio.currentTime >= end) {
        audio.pause();
        clearInterval(audio._segmentTimer);
      }
    }, 100);
  });
}

function normalize(str) {
  return str.replace(/[.,!?\-]/g, '').replace(/\s+/g, '').toLowerCase();
}


function compare() 
{
  var userInput= document.getElementById('answer').value;
  var correctAnswer=currentData.answer;
  
  var userInput1=userInput.replace(punctuation_chars, "");
  var correctAnswer1=correctAnswer.replace(punctuation_chars, "");

  const userInput2 = userInput1.replace(/\s/g, "");
  const correctAnswer2 = correctAnswer1.replace(/\s/g, "");

	// 完全一致の場合
	if (userInput2.toLowerCase() === correctAnswer2.toLowerCase()) 
	{
	  var result_div= document.getElementById("result");
	  result_div.style.backgroundColor = '#2d98da';
	  result_div.innerHTML =correctAnswer;

	} 
	else 
	{
				  // 差分表示：最長共通部分列（LCS）による比較
				  const a = [];
				  for (let i = 0; i <= userInput2.length; i++) 
				  {
				    a[i] = [];
				    for (let j = 0; j <= correctAnswer2.length; j++) 
				    {
				      a[i][j] = 0;
				    }
				  }

				  for (let i = 0; i < userInput2.length; i++) 
				  {
				    for (let j = 0; j < correctAnswer2.length; j++) 
				    {
				      if (userInput2.charAt(i).toLowerCase() === correctAnswer2.charAt(j).toLowerCase()) 
				      {
				        a[i + 1][j + 1] = a[i][j] + 1;
				      } 
				      else 
				      {
				        a[i + 1][j + 1] = Math.max(a[i + 1][j], a[i][j + 1]);
				      }
				    }
				  }

				  const n = [];
				  const A = [];
				  let l = userInput2.length;
				  let i = correctAnswer2.length;

				  while (l !== 0 && i !== 0) 
				  {
					    if (a[l][i] === a[l - 1][i]) 
					    {
					      n.unshift(`<span style='color:red'><b>${userInput2.charAt(l - 1)}</b></span>`);
					      l--;
					    } 
					    else if (a[l][i] === a[l][i - 1]) 
					    {
					      A.unshift("*");
					      i--;
					    } 
					    else 
					    {
					      n.unshift(`<span style='color:green'><b>${userInput2.charAt(l - 1)}</b></span>`);
					      A.unshift(correctAnswer2.charAt(i - 1));
					      l--;
					      i--;
					    }
				  }

				  while (l > 0) 
				  {
				    n.unshift(`<span style='color:red'><b>${userInput2.charAt(l - 1)}</b></span>`);
				    l--;
				  }

				  while (i > 0) 
				  {
				    A.unshift("*");
				    i--;
				  }
	  
	    // 元の文のスペース位置を記録
       var spacePositions = [];
       for (let i = 0; i < correctAnswer1.length; i++) {
         if (correctAnswer1[i] === ' ') spacePositions.push(i);
       }
      
      for (let k = 0; k < spacePositions.length; k++) 
      {
        A.splice(spacePositions[k], 0, ' ');
      }

       spacePositions = [];
       for (let i = 0; i < userInput1.length; i++) {
         if (userInput1[i] === ' ') spacePositions.push(i);
       }
       
      for (let k = 0; k < spacePositions.length; k++) 
      {
        n.splice(spacePositions[k], 0, ' ');
      }

      
      var result_div= document.getElementById("result");
      result_div.style.backgroundColor = '#D2B48C';

      // オリジナル文を差分に挿入（視認性のためにスペース入りで）
      result_div.innerHTML = "あなたの解答：<pre style='white-space:pre-wrap;'>"+n.join("")+"</pre>";
      result_div.innerHTML += "正解　　　　：<pre style='white-space:pre-wrap;color:green'>"+A.join("")+"</pre>";

	}
  
}

function showAnswer() 
{
  var result_div= document.getElementById("result");
  result_div.style.backgroundColor = '#2d98da';
  result_div.innerHTML =currentData.answer;
}


async function postResult() 
{
  var id_v=currentData.id;
  var testing_date_v=currentData.testing_date;
  var forgetting_curve_date_v=currentData.forgetting_curve_date;
  var faild_flg_v=currentData.faild_flg;
  
  var failed_value= document.getElementById("failed_checkbox").checked;
  
  if(failed_value == true)
  {  
  	forgetting_curve_date_v=1;
  	faild_flg_v=1;
  	
    var testday = new Date();
    testday.setDate(testday.getDate() + forgetting_curve_date_v);
    
    var year_tmp=testday.getFullYear();
    var month_tmp=('0'+(testday.getMonth()+1)).slice(-2);
    var day_tmp=('0'+testday.getDate()).slice(-2);
    
    testing_date_v=year_tmp+'-'+month_tmp+'-'+day_tmp;
  }
  else
  {
  	forgetting_curve_date_v=forgetting_curve_date_v*2;
  	faild_flg_v=0;
  	
  	if(forgetting_curve_date_v>32)
  	{
  		forgetting_curve_date_v=32;
  	}

    var testday = new Date();
    testday.setDate(testday.getDate() + forgetting_curve_date_v);
    
    var year_tmp=testday.getFullYear();
    var month_tmp=('0'+(testday.getMonth()+1)).slice(-2);
    var day_tmp=('0'+testday.getDate()).slice(-2);
    
    testing_date_v=year_tmp+'-'+month_tmp+'-'+day_tmp;
  
  }

  const postData = {id:id_v, testing_date: testing_date_v, forgetting_curve_date: forgetting_curve_date_v,faild_flg:faild_flg_v };
  
  await fetch('../php/set_test_result.php', 
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(postData)
  });
}

function failed() 
{
  document.getElementById("failed_checkbox").checked=true;
}


function timeToSec(t) 
{
  return t;
}
