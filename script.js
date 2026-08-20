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
        // استخدام API بديل ومجاني لمعالجة روابط الفيديوهات
        const response = await fetch(`https://api.cobalt.tools/api/json`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                url: urlInput
            })
        });

        const data = await response.json();

        if (data && data.url) {
            downloadLink.href = data.url;
            statusText.innerText = 'تم تجهيز الفيديو بنجاح!';
            resultContainer.style.display = 'block';
        } else if (data && data.picker && data.picker.length > 0) {
            downloadLink.href = data.picker[0].url;
            statusText.innerText = 'تم تجهيز الفيديو بنجاح!';
            resultContainer.style.display = 'block';
        } else {
            alert('عذراً، لم نتمكن من معالجة هذا الرابط. تأكد أنه عام وصحيح.');
        }
    } catch (error) {
        console.error(error);
        alert('حدث خطأ في الاتصال. يرجى التأكد من أن الرابط صحيح ومحاولة مرة أخرى.');
    } finally {
        btn.innerHTML = '<i class="fa-solid fa-arrow-down"></i> تحميل';
    }
});
