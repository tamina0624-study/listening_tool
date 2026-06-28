var formData = "";

document.addEventListener('DOMContentLoaded', () => {
  const dropZone = document.getElementById('drop_zone');

  dropZone.addEventListener('dragover', e => {
    e.preventDefault();
    dropZone.style.borderColor = '#00aaff';
    dropZone.textContent = 'Drop to upload';
  });

  dropZone.addEventListener('dragleave', e => {
    e.preventDefault();
    dropZone.style.borderColor = '#666';
    dropZone.textContent = 'Drop SQL text file here';
  });

  dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.style.borderColor = '#666';
    const file = e.dataTransfer.files[0];

    if (!file || !file.name.endsWith('.txt')) {
      alert('Please drop a .txt file containing SQL statements.');
      return;
    }

    const reader = new FileReader();
    reader.onload = readfile;
    reader.readAsText(file);
  });
});

function readfile(event) 
{
  const fileContent = event.target.result;
  
  formData = new FormData();
  formData.append('sql_text', fileContent);

  input_probrem_info();
}

function input_probrem_info() {
  const dropZone = document.getElementById('drop_zone');

  fetch('../php/set_test_program.php', {
    method: 'POST',
    body: formData
  })
  .then(res => res.text())
  .then(msg => {
    alert(msg);
    dropZone.textContent = 'Upload complete!';
  });
}
