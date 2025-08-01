// โค้ดจะเริ่มทำงานเมื่อหน้าเว็บโหลดเสร็จสมบูรณ์
document.addEventListener('DOMContentLoaded', () => {

    // 1. การแสดง/ซ่อนส่วนข้อมูลเมื่อคลิกปุ่ม
    const readMoreBtn = document.getElementById('readMoreBtn');
    const moreText = document.getElementById('historyMoreText');

    readMoreBtn.addEventListener('click', () => {
        if (moreText.style.display === 'none') {
            moreText.style.display = 'block';
            readMoreBtn.textContent = 'ย่อ';
        } else {
            moreText.style.display = 'none';
            readMoreBtn.textContent = 'อ่านเพิ่มเติม';
        }
    });

    // 2. การเปลี่ยนสีปุ่มเมื่อเมาส์ชี้
    const originalColor = '#4CAF50';
    const hoverColor = '#3e8e41';

    readMoreBtn.addEventListener('mouseover', () => {
        readMoreBtn.style.backgroundColor = hoverColor;
    });

    readMoreBtn.addEventListener('mouseout', () => {
        readMoreBtn.style.backgroundColor = originalColor;
    });

    // 3. การแจ้งเตือนเมื่อคลิกรูปภาพในแกลเลอรี
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    galleryImages.forEach((img, index) => {
        img.addEventListener('click', () => {
            alert(คุณคลิกที่รูปภาพที่ ${index + 1} ในแกลเลอรี);
        });
    });

});
