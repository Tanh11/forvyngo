const flowerImages = [
    'images/hoa1.png',
    'images/hoa2.png'
];

let isOpened = false;
let enteredPasskey = "";
const CORRECT_PASSKEY = "1207"; // Mật mã của bạn

// 1. Mở quà -> Hoa rơi
function openGift() {
    if (isOpened) return;
    isOpened = true;

    const giftBox = document.getElementById('giftBox');
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const step3 = document.getElementById('step-3');

    giftBox.classList.add('open');

    setTimeout(() => {
        step1.classList.remove('active');
        step2.classList.add('active');
        const duration = startContinuousFlowerFill();

        // Đợi hoa phủ kín + 5s dừng ngắm -> Tự chuyển sang Bước 3 (Thông điệp & Ổ khóa)
        setTimeout(() => {
            step2.classList.remove('active');
            step3.classList.add('active');
        }, duration + 5000);
    }, 600);
}

// 2. Hoa rơi nối tiếp tràn màn hình
function startContinuousFlowerFill() {
    const container = document.getElementById('rain-container');
    container.innerHTML = '';

    const rows = 10;
    const cols = 20;
    let maxDelay = 0;
    const fallDuration = 2.5;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const flower = document.createElement('img');
            flower.className = 'falling-rose';
            
            // Xen kẽ 2 loại hoa
            flower.src = flowerImages[(r + c) % flowerImages.length];
            
            // Phân bổ tọa độ ngang theo lưới có thêm chút ngẫu nhiên để tự nhiên
            const leftPercent = (c / cols) * 100 + (Math.random() * 4 - 2);
            flower.style.left = `${leftPercent}vw`;
            
            // Kích thước hoa đủ to để đè phủ kín nền
            const size = 110 + Math.random() * 40;
            flower.style.width = `${size}px`;
            flower.style.height = `${size}px`;

            // Đích đến dừng lại (từ trên xuống dưới dần dần)
            const targetTop = (r / rows) * 100 - (Math.random() * 5);
            flower.style.setProperty('--target-top', `${targetTop}vh`);
            
            // Góc xoay tự nhiên
            const randomRotation = Math.floor(Math.random() * 360);
            flower.style.setProperty('--target-rotation', `${randomRotation}deg`);
            
            // Hoa rơi nối tiếp lần lượt từ hàng trên xuống hàng dưới
            const delay = (r * 0.35) + (Math.random() * 0.4);
            flower.style.animationDuration = `${fallDuration}s`;
            flower.style.animationDelay = `${delay}s`;
            
            if (delay > maxDelay) {
                maxDelay = delay;
            }

            container.appendChild(flower);
        }
    }
    return (maxDelay + fallDuration) * 1000;
}

// 3. Bấm ổ khóa chuyển sang bàn phím nhập mã
function goToPasskey() {
    document.getElementById('step-3').classList.remove('active');
    document.getElementById('step-4').classList.add('active');
}

// 4. Xử lý bấm bàn phím mã số
function pressKey(num) {
    if (enteredPasskey.length < 4) {
        enteredPasskey += num;
        updateDots();
    }

    if (enteredPasskey.length === 4) {
        if (enteredPasskey === CORRECT_PASSKEY) {
            // Đúng mật mã 1207
            document.getElementById('passkey-status').innerText = "Unlocked";
            document.getElementById('error-msg').innerText = "";
            document.querySelectorAll('.dot').forEach(d => d.classList.add('unlocked'));

            // Chuyển sang Bước 5 (Loading vòng hoa)
            setTimeout(() => {
                document.getElementById('step-4').classList.remove('active');
                document.getElementById('step-5').classList.add('active');
                createFlowerRing();

                // Đợi Loading 3.5s rồi mở Album ảnh kỷ niệm (Bước 6)
                setTimeout(() => {
                    document.getElementById('step-5').classList.remove('active');
                    document.getElementById('step-6').classList.add('active');
                }, 3500);
            }, 800);
        } else {
            // Sai mật mã
            document.getElementById('error-msg').innerText = "Wrong passkey, try again";
            setTimeout(() => {
                clearKey();
            }, 600);
        }
    }
}

function clearKey() {
    enteredPasskey = "";
    document.getElementById('error-msg').innerText = "";
    updateDots();
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index < enteredPasskey.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled', 'unlocked');
        }
    });
}

// 5. Tạo Vòng Hoa Xoay Loading bằng 2 ảnh hoa của bạn
function createFlowerRing() {
    const ring = document.getElementById('flowerRing');
    ring.innerHTML = '';
    const totalRingFlowers = 8; // 8 bông kết thành vòng tròn
    const radius = 65; // Bán kính vòng tròn

    for (let i = 0; i < totalRingFlowers; i++) {
        const img = document.createElement('img');
        img.className = 'ring-flower';
        // Xen kẽ 2 bông hoa của bạn
        img.src = flowerImages[i % flowerImages.length];

        const angle = (i / totalRingFlowers) * (2 * Math.PI);
        const x = Math.cos(angle) * radius + 65; // Căn giữa
        const y = Math.sin(angle) * radius + 65;

        img.style.left = `${x}px`;
        img.style.top = `${y}px`;
        ring.appendChild(img);
    }
}