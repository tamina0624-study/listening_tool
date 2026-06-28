function goto_setting() {
  const text_name = document.getElementById('text_name').value;
  const text_section = document.getElementById('text_section').value;
  if (text_name && text_section) {
    localStorage.setItem('text_name', text_name);
    localStorage.setItem('text_section', text_section);
    window.location.href = '../setting/setting.html';
  } else {
    alert('Enter text info');
  }
}

function goto_testing() {
  const text_name = document.getElementById('text_name').value;
  const text_section = document.getElementById('text_section').value;
  if (text_name && text_section) {
    localStorage.setItem('text_name', text_name);
    localStorage.setItem('text_section', text_section);

    window.location.href = '../testing/testing.html';
  } else {
    alert('Enter text info');
  }
}

