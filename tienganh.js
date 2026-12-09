
    // 1. DỮ LIỆU KHÓA HỌC (Bạn có thể tự thêm bao nhiêu Level và từ vựng tùy thích)
    const courseData = [
      {
        levelName: "Cấp độ 1: Khởi động (Cơ bản - A1)",
        lessons: [
          {
            id: "lv1-1",
            title: "Bài 1: Thói quen hàng ngày",
            words: [
              { word: "coffee", phonetic: "/ˈkɒf.i/", clue: "A hot dark drink that helps you wake up in the morning.", meaning: "Cà phê (danh từ)" },
              { word: "habit", phonetic: "/ˈhæb.ɪt/", clue: "Something you do often and regularly.", meaning: "Thói quen (danh từ)" },
              { word: "sleep", phonetic: "/sliːp/", clue: "You do this at night with your eyes closed.", meaning: "Ngủ (động từ / danh từ)" },
              { word: "water", phonetic: "/ˈwɔː.tər/", clue: "Clear liquid that falls as rain and you drink every day.", meaning: "Nước (danh từ)" }
            ]
          },
          {
            id: "lv1-2",
            title: "Bài 2: Hành động phổ biến",
            words: [
              { word: "focus", phonetic: "/ˈfəʊ.kəs/", clue: "To give all your attention to one thing.", meaning: "Tập trung (động từ)" },
              { word: "learn", phonetic: "/lɜːn/", clue: "To get knowledge or a new skill.", meaning: "Học hỏi (động từ)" },
              { word: "write", phonetic: "/raɪt/", clue: "To make letters or words on paper or a screen.", meaning: "Viết (động từ)" },
              { word: "share", phonetic: "/ʃeər/", clue: "To give a part of something you have to others.", meaning: "Chia sẻ (động từ)" }
            ]
          }
        ]
      },
      {
        levelName: "Cấp độ 2: Công sở & Công nghệ (Trung cấp - B1)",
        lessons: [
          {
            id: "lv2-1",
            title: "Bài 1: Môi trường làm việc",
            words: [
              { word: "deadline", phonetic: "/ˈded.laɪn/", clue: "A time or day by which a project must be finished.", meaning: "Hạn chót (danh từ)" },
              { word: "meeting", phonetic: "/ˈmiː.tɪŋ/", clue: "An event where people come together to discuss work.", meaning: "Cuộc họp (danh từ)" },
              { word: "salary", phonetic: "/ˈsæl.ər.i/", clue: "Money that employees receive every month for doing their job.", meaning: "Tiền lương (danh từ)" },
              { word: "client", phonetic: "/ˈklaɪ.ənt/", clue: "A customer who pays for a professional service.", meaning: "Khách hàng (danh từ)" }
            ]
          },
          {
            id: "lv2-2",
            title: "Bài 2: Thế giới lập trình",
            words: [
              { word: "browser", phonetic: "/ˈbraʊ.zər/", clue: "Software like Chrome or Safari used to surf the internet.", meaning: "Trình duyệt web (danh từ)" },
              { word: "deploy", phonetic: "/dɪˈplɔɪ/", clue: "To release software or a website so users can use it.", meaning: "Triển khai hệ thống (động từ)" },
              { word: "database", phonetic: "/ˈdeɪ.tə.beɪs/", clue: "An organized collection of data stored in a computer.", meaning: "Cơ sở dữ liệu (danh từ)" },
              { word: "keyboard", phonetic: "/ˈkiː.bɔːd/", clue: "The device with buttons you are typing on right now.", meaning: "Bàn phím (danh từ)" }
            ]
          }
        ]
      }
    ];

    // 2. BIẾN TRẠNG THÁI
    let currentLesson = null;
    let currentWordIndex = 0;
    let currentLetterIndex = 0;
    let isWordUnlocked = false;
    let completedLessons = JSON.parse(localStorage.getItem('typeRecall_completed')) || [];

    // 3. KHỞI TẠO MENU BÀI HỌC
    function renderMenu() {
      const menuScreen = document.getElementById('menu-screen');
      menuScreen.innerHTML = '';

      courseData.forEach(level => {
        const section = document.createElement('div');
        section.className = 'level-section';
        section.innerHTML = `<div class="level-title">${level.levelName}</div>`;

        const grid = document.createElement('div');
        grid.className = 'lesson-grid';

        level.lessons.forEach(lesson => {
          const isDone = completedLessons.includes(lesson.id);
          const card = document.createElement('div');
          card.className = `lesson-card ${isDone ? 'completed' : ''}`;
          card.innerHTML = `
            <h3>${lesson.title}</h3>
            <span>${lesson.words.length} từ vựng</span>
          `;
          card.onclick = () => startLesson(lesson);
          grid.appendChild(card);
        });

        section.appendChild(grid);
        menuScreen.appendChild(section);
      });
    }

    // 4. BẮT ĐẦU BÀI HỌC
    function startLesson(lesson) {
  currentLesson = lesson;
  currentWordIndex = 0;
  document.getElementById('menu-screen').style.display = 'none';
  document.getElementById('game-screen').style.display = 'block';
  document.getElementById('lesson-title-display').innerText = lesson.title;
  loadWord();
  
  // Kích hoạt bàn phím ngay khi người dùng chạm chọn bài học
  const input = document.getElementById('mobile-input');
  if (input) input.focus();
}
    function backToMenu() {
      window.speechSynthesis.cancel();
      document.getElementById('game-screen').style.display = 'none';
      document.getElementById('menu-screen').style.display = 'block';
      renderMenu();
    }

    // 5. HIỂN THỊ TỪ CẦN ĐOÁN
    function loadWord() {
      const wordObj = currentLesson.words[currentWordIndex];
      currentLetterIndex = 0;
      isWordUnlocked = false;

      document.getElementById('progress-display').innerText = `Từ ${currentWordIndex + 1} / ${currentLesson.words.length}`;
      document.getElementById('clue-text').innerText = `"${wordObj.clue}"`;
      document.getElementById('phonetic-text').innerText = wordObj.phonetic;

      // Khóa nghĩa tiếng Việt
      const meaningBox = document.getElementById('meaning-box');
      meaningBox.className = 'meaning-box locked';
      document.getElementById('meaning-content').innerHTML = '🔒 Gõ đúng từ tiếng Anh ở trên để mở khóa nghĩa tiếng Việt';

      document.getElementById('next-btn').style.display = 'none';
      document.getElementById('hint-btn').style.display = 'inline-block';

      // Tạo các ô ký tự trống
      const slotsContainer = document.getElementById('word-slots');
      slotsContainer.innerHTML = '';
      for (let i = 0; i < wordObj.word.length; i++) {
        const box = document.createElement('div');
        box.className = 'letter-box' + (i === 0 ? ' active' : '');
        box.id = `slot-${i}`;
        slotsContainer.appendChild(box);
      }

      // Tự động đọc phát âm từ mới
      speakCurrentWord();
    }

    // 6. PHÁT ÂM TIẾNG ANH BẰNG WEB SPEECH API
    function speakCurrentWord() {
      if (!currentLesson) return;
      const word = currentLesson.words[currentWordIndex].word;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-UK';
      utterance.rate = 0.9; // Đọc hơi chậm một chút cho dễ nghe
      window.speechSynthesis.speak(utterance);
    }

    // 7. GỢI Ý 1 CHỮ CÁI
    function useHint() {
      if (isWordUnlocked) return;
      const targetWord = currentLesson.words[currentWordIndex].word;
      if (currentLetterIndex < targetWord.length) {
        handleLetterInput(targetWord[currentLetterIndex]);
      }
    }

    function handleLetterInput(typedChar) {
      const wordObj = currentLesson.words[currentWordIndex];
      const targetWord = wordObj.word.toLowerCase();
      const currentSlot = document.getElementById(`slot-${currentLetterIndex}`);

      if (typedChar === targetWord[currentLetterIndex]) {
        // Gõ đúng ký tự
        currentSlot.innerText = typedChar;
        currentSlot.classList.remove('active', 'wrong');
        currentSlot.classList.add('correct');
        currentLetterIndex++;

        if (currentLetterIndex < targetWord.length) {
          document.getElementById(`slot-${currentLetterIndex}`).classList.add('active');
        } else {
          // Hoàn thành cả từ -> Mở khóa nghĩa!
          unlockMeaning(wordObj);
        }
      } else {
        // Gõ sai ký tự -> Hiệu ứng rung
        currentSlot.innerText = typedChar;
        currentSlot.classList.add('wrong');
        setTimeout(() => {
          if (!isWordUnlocked && currentSlot.classList.contains('wrong')) {
            currentSlot.innerText = '';
            currentSlot.classList.remove('wrong');
          }
        }, 350);
      }
    }

    // 9. MỞ KHÓA NGHĨA TIẾNG VIỆT
    function unlockMeaning(wordObj) {
      isWordUnlocked = true;
      speakCurrentWord(); // Đọc lại từ một lần nữa để khắc sâu trí nhớ

      const meaningBox = document.getElementById('meaning-box');
      meaningBox.className = 'meaning-box unlocked';
      document.getElementById('meaning-content').innerHTML = `
        <div class="meaning-vn">🎉 ${wordObj.meaning}</div>
        <div class="next-hint">Nhấn <b>Enter</b> hoặc bấm nút bên dưới để tiếp tục</div>
      `;

      document.getElementById('hint-btn').style.display = 'none';
      const nextBtn = document.getElementById('next-btn');
      nextBtn.style.display = 'inline-block';
      nextBtn.innerText = (currentWordIndex === currentLesson.words.length - 1) 
        ? "Hoàn thành bài học 🏆" 
        : "Từ tiếp theo (Enter) →";
    }

    // 10. CHUYỂN TỪ TIẾP THEO HOẶC KẾT THÚC BÀI
    function nextWord() {
      if (currentWordIndex < currentLesson.words.length - 1) {
        currentWordIndex++;
        loadWord();
      } else {
        // Lưu trạng thái hoàn thành bài học
        if (!completedLessons.includes(currentLesson.id)) {
          completedLessons.push(currentLesson.id);
          localStorage.setItem('typeRecall_completed', JSON.stringify(completedLessons));
        }
        alert(`Chúc mừng! Bạn đã hoàn thành "${currentLesson.title}"!`);
        backToMenu();
      }
    }

    // Chạy lần đầu
    renderMenu();
const mobileInput = document.getElementById('mobile-input');
const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
let lastInputTime = 0;

// 1. Chỉ mở bàn phím khi chạm vào vùng ô chữ
if (mobileInput) {
  mobileInput.addEventListener('click', () => {
    if (!isWordUnlocked) mobileInput.focus();
  });

  // 2. Xử lý gõ chữ trên ĐIỆN THOẠI (qua sự kiện input)
  mobileInput.addEventListener('input', (e) => {
    if (document.getElementById('game-screen').style.display !== 'block') return;

    const val = e.target.value;
    e.target.value = ''; // Xóa ngay lập tức để tránh bộ gõ điện thoại ghép từ
    if (!val) return;

    // Chống nhảy đúp ký tự nếu 2 sự kiện bắn ra cách nhau dưới 50ms
    const now = Date.now();
    if (now - lastInputTime < 50) return;
    lastInputTime = now;

    // Chỉ lấy đúng 1 ký tự cuối cùng vừa gõ
    const char = val.slice(-1).toLowerCase();
    if (!isWordUnlocked && /^[a-z]$/.test(char)) {
      handleLetterInput(char);
    }
  });

  // Bắt phím Enter trên bàn phím ảo điện thoại
  mobileInput.addEventListener('keydown', (e) => {
    if (isWordUnlocked && e.key === 'Enter') {
      e.preventDefault();
      nextWord();
    }
  });
}

// 3. Xử lý gõ chữ trên MÁY TÍNH, bỏ qua sự kiện xuất phát từ mobileInput
document.addEventListener('keydown', (e) => {
  if (document.getElementById('game-screen').style.display !== 'block') return;
  
  // Trên thiết bị cảm ứng, chỉ nhận chữ qua input để tránh xử lý hai lần.
  if (isTouchDevice || e.target === mobileInput || document.activeElement === mobileInput) return;

  if (isWordUnlocked && e.key === 'Enter') {
    nextWord();
  } else if (!isWordUnlocked && /^[a-zA-Z]$/.test(e.key)) {
    const now = Date.now();
    if (now - lastInputTime < 50) return;
    lastInputTime = now;

    handleLetterInput(e.key.toLowerCase());
  }
});
let toastTimeout;

function useHint() {
  const toast = document.getElementById('toast-msg');
  if (!toast) return;

  // Trượt thông báo xuống màn hình
  toast.style.transform = 'translateX(-50%) translateY(0)';

  // Reset bộ đếm nếu người dùng bấm liên tục
  clearTimeout(toastTimeout);
  
  toastTimeout = setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(-100px)';
  }, 2000);

  // Vẫn giữ bàn phím mở để gõ tiếp
  const mobileInput = document.getElementById('mobile-input');
  if (mobileInput && !isWordUnlocked) {
    mobileInput.focus();
  }
}