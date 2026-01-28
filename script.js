// --- Game Logic ---

// >>> ตั้งรหัสวันเกิดที่นี่ (เช่น วันที่ 25 เดือน 01) <<<
const correctBirthCode = '28012004'; 

// --- Level 1: Knock Door ---
let knockCount = 0;
const maxKnocks = 10;
const door = document.getElementById('door');
const doorProgress = document.getElementById('door-progress');
const scene1 = document.getElementById('scene-1');
const scenePasscode = document.getElementById('scene-passcode'); // หน้าใหม่
const scene2 = document.getElementById('scene-2'); // หน้าเค้ก

function knockDoor(event) {
    knockCount++;
    let percentage = (knockCount / maxKnocks) * 100;
    doorProgress.style.width = percentage + '%';
    
    door.parentElement.classList.add('shake');
    createBang(event.clientX, event.clientY);

    setTimeout(() => {
        door.parentElement.classList.remove('shake');
    }, 300);

    if (knockCount >= maxKnocks) {
        // ประตูเปิด -> ไปหน้าใส่รหัส (Scene Passcode)
        door.style.transform = 'perspective(600px) rotateY(-80deg)';
        setTimeout(() => {
            scene1.classList.add('hidden');
            scenePasscode.classList.remove('hidden'); // โชว์หน้าใส่รหัส
        }, 800);
    }
}

// --- Level 1.5: Passcode Logic ---
let currentCode = '';
const dots = document.querySelectorAll('.comic-dot');
const passMsg = document.getElementById('passcode-msg');

function pressBirthKey(num) {
    if (currentCode.length < 8) {
        currentCode += num;
        updatePassDots();

        // เมื่อครบ 8 หลัก เช็คทันที
        if (currentCode.length === 8) {
            setTimeout(checkBirthCode, 200);
        }
    }
}

function clearBirthKey() {
    currentCode = '';
    updatePassDots();
    passMsg.innerHTML = 'หยุดก่อน! ✋<br>บอก "รหัสลับ" มาซะดีๆ<br>(ใบ้: วันเกิดแกไง!)';
    passMsg.style.color = 'black';
}

function updatePassDots() {
    dots.forEach((dot, index) => {
        if (index < currentCode.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    });
}

function checkBirthCode() {
    if (currentCode === correctBirthCode) {
        // รหัสถูก -> ไปหน้าเค้ก
        passMsg.innerHTML = 'ถูกต้อง! เชิญจ้า... 😎';
        setTimeout(() => {
            scenePasscode.classList.add('hidden');
            scene2.classList.remove('hidden');
        }, 800);
    } else {
        // รหัสผิด
        passMsg.innerHTML = 'ผิดเว้ย! ลืมวันเกิดตัวเองเรอะ! 💢<br>(ลองใหม่ซิ)';
        passMsg.style.color = 'red'; // เปลี่ยนสีตัวอักษรเป็นแดง (แต่ยังดำในธีม)
        document.querySelector('.comic-container').classList.add('shake');
        setTimeout(() => {
            document.querySelector('.comic-container').classList.remove('shake');
            clearBirthKey();
        }, 500);
    }
}

// สร้างเอฟเฟกต์ตัวหนังสือ "ปัง!"
function createBang(x, y) {
    const text = document.createElement('div');
    text.innerText = ['ปัง!', 'Knock!', 'โป๊ก!'][Math.floor(Math.random()*3)];
    text.style.position = 'fixed';
    text.style.left = x + 'px';
    text.style.top = y + 'px';
    text.style.color = 'black';
    text.style.fontSize = '2rem';
    text.style.fontWeight = 'bold';
    text.style.pointerEvents = 'none';
    text.style.transform = 'translate(-50%, -50%) rotate(' + (Math.random()*40 - 20) + 'deg)';
    text.style.transition = 'opacity 0.5s, transform 0.5s';
    document.body.appendChild(text);

    setTimeout(() => {
        text.style.opacity = '0';
        text.style.transform = 'translate(-50%, -100%) scale(1.5)';
        setTimeout(() => text.remove(), 500);
    }, 50);
}

// --- Level 2: Light Candles ---
let litCandles = 0;
const totalCandles = 3;
const scene3 = document.getElementById('scene-3');

function lightCandle(element) {
    if (!element.classList.contains('lit')) {
        element.classList.add('lit');
        litCandles++;
        createBang(element.getBoundingClientRect().left + 10, element.getBoundingClientRect().top);

        if (litCandles === totalCandles) {
            setTimeout(() => {
                scene2.classList.add('hidden');
                scene3.classList.remove('hidden');
                startConfetti();
            }, 1000);
        }
    }
}

// --- Level 3: Confetti ---
function startConfetti() {
    for (let i = 0; i < 50; i++) {
        createConfetti();
    }
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = -10 + 'px';
    
    const colors = ['#000', '#333', '#888', '#fff', '#ff3333']; // เพิ่มสีแดงนิดนึงให้ดูสดใส
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    const duration = Math.random() * 3 + 2;
    confetti.style.transition = `top ${duration}s linear, transform ${duration}s linear`;
    
    document.body.appendChild(confetti);

    setTimeout(() => {
        confetti.style.top = '110vh';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    }, 100);

    setTimeout(() => {
        confetti.remove();
        createConfetti();
    }, duration * 1000);
}