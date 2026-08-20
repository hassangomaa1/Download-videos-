document.getElementById('download-btn').addEventListener('click', async function() {
    const urlInput = document.getElementById('url-input').value.trim();
    const resultContainer = document.getElementById('result-container');
    const downloadLink = document.getElementById('download-link');
    const statusText = document.getElementById('status-text');
    const btn = document.getElementById('download-btn');

    if (!urlInput) {
        alert('الرجاء إدخال رابط الفيديو أولاً!');
        return;
    }

    btn.innerText = 'جاري المعالجة...';
    resultContainer.style.display = 'none';

    try {
        // الاتصال بخدمة مجانية شاملة لتحميل الفيديوهات
        const response = await fetch('https://co.wukko.me/api/json', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                url: urlInput,
                vQuality: '720'
            })
        });

        const data = await response.json();

        if (data.status === 'stream' || data.status === 'redirect' || data.url) {
            downloadLink.href = data.url;
            statusText.innerText = 'تم معالجة الفيديو بنجاح من المنصة!';
            resultContainer.style.display = 'block';
        } else if (data.status === 'picker') {
            // لو الفيديو يحتوي على أكثر من جودة، نأخذ الجودة الأولى المتاحة
            downloadLink.href = data.picker[0].url;
            statusText.innerText = 'تم تجهيز الفيديو بأعلى جودة!';
            resultContainer.style.display = 'block';
        } else {
            alert('تعذر التحميل، تأكد أن الرابط عام وصحيح.');
        }
    } catch (error) {
        console.error(error);
        alert('حدث خطأ أثناء الاتصال بالخادم، حاول مرة أخرى.');
    } finally {
        btn.innerHTML = '<i class="fa-solid fa-arrow-down"></i> تحميل';
    }
});
