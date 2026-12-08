const mobileInput = document.getElementById('mobile-input');

// Hàm ép điện thoại bật bàn phím ảo
function focusMobileInput() {
  if (mobileInput && !isWordUnlocked) {
    mobileInput.focus();
  }
}

// Bắt sự kiện nhập ký tự từ bàn phím điện thoại (và cả máy tính)
mobileInput.addEventListener('input', (e) => {
  if (document.getElementById('game-screen').style.display !== 'block') return;
  
  const val = e.target.value;
  if (!val) return;

  // Lấy ký tự vừa gõ cuối cùng
  const lastChar = val.slice(-1);
  e.target.value = ''; // Xóa ngay để đón ký tự tiếp theo

  if (!isWordUnlocked && /^[a-zA-Z]$/.test(lastChar)) {
    handleLetterInput(lastChar.toLowerCase());
  }
});

// Bắt phím Enter để qua từ tiếp theo
mobileInput.addEventListener('keydown', (e) => {
  if (isWordUnlocked && e.key === 'Enter') {
    nextWord();
  }
});

// Giữ hỗ trợ gõ trực tiếp trên máy tính nếu người dùng không bấm vào ô chữ
document.addEventListener('keydown', (e) => {
  if (document.getElementById('game-screen').style.display !== 'block') return;
  if (document.activeElement !== mobileInput) {
    focusMobileInput();
    if (isWordUnlocked && e.key === 'Enter') {
      nextWord();
    } else if (!isWordUnlocked && /^[a-zA-Z]$/.test(e.key)) {
      handleLetterInput(e.key.toLowerCase());
    }
  }
});