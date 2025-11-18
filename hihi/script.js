document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('birthday-music');
    const toggleButton = document.getElementById('music-toggle');
    let isPlaying = false;

    const pages = document.querySelectorAll('.page');
    let currentPageIndex = 0; // Trang hiện tại, bắt đầu từ 0 (trang bìa)

    // Hàm cập nhật trạng thái các trang
    function updatePageDisplay() {
        pages.forEach((page, index) => {
            if (index === currentPageIndex) {
                page.classList.add('active');
                page.classList.remove('hidden-left');
                page.style.zIndex = 10; // Đảm bảo trang hiện tại ở trên cùng
            } else if (index < currentPageIndex) {
                page.classList.add('hidden-left');
                page.classList.remove('active');
                page.style.zIndex = currentPageIndex - index; // Đẩy các trang đã lật xuống dưới
            } else {
                page.classList.remove('active', 'hidden-left');
                page.style.zIndex = 1; // Các trang chưa lật ở dưới cùng
            }
        });
    }

    // Xử lý nút Next Page
    document.querySelectorAll('.next-page-btn').forEach(button => {
        button.addEventListener('click', () => {
            if (currentPageIndex < pages.length - 1) {
                currentPageIndex++;
                updatePageDisplay();
            } else {
                alert('Bạn đã đến cuối sách rồi! Happy Birthday!');
            }
        });
    });

    // Xử lý nút Previous Page
    document.querySelectorAll('.prev-page-btn').forEach(button => {
        button.addEventListener('click', () => {
            if (currentPageIndex > 0) {
                currentPageIndex--;
                updatePageDisplay();
            }
        });
    });

    // Khởi tạo hiển thị trang đầu tiên
    updatePageDisplay();

    // Xử lý nút Phát/Dừng nhạc
    toggleButton.addEventListener('click', () => { 

        if (isPlaying) {
            music.pause();
            toggleButton.innerHTML = '<span class="icon">&#9836;</span> Phát Nhạc';
        } else {
            const playPromise = music.play();

            if (playPromise !== undefined) {
                playPromise.then(_ => {
                    toggleButton.innerHTML = '<span class="icon">&#9208;</span> Dừng Nhạc';
                    isPlaying = true;
                })
                .catch(error => {
                    console.log("Tự động phát bị chặn:", error);
                    alert("Trình duyệt đã chặn tự động phát nhạc. Vui lòng click lại nút để phát!");
                    isPlaying = false;
                });
            }
        }
    });
    
    // Cập nhật trạng thái nút nếu nhạc bị dừng/kết thúc bởi trình duyệt
    music.onpause = () => {
        isPlaying = false;
        toggleButton.innerHTML = '<span class="icon">&#9836;</span> Phát Nhạc';
    };

    music.onplay = () => {
        isPlaying = true;
        toggleButton.innerHTML = '<span class="icon">&#9208;</span> Dừng Nhạc';
    };
});