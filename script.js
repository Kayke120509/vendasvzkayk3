document.addEventListener('DOMContentLoaded', () => {
    const buyBtn = document.getElementById('main-buy-btn');
    const paymentArea = document.getElementById('payment-area');
    const copyBtn = document.getElementById('copy-btn');
    const pixCode = document.getElementById('pix-code');

    buyBtn.addEventListener('click', () => {
        const qrBox = document.getElementById('qrcode');
        const url = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(pixCode.value)}`;
        qrBox.innerHTML = `<img src="${url}" alt="PIX QR Code">`;
        paymentArea.style.display = 'block';
        buyBtn.style.display = 'none';
        paymentArea.scrollIntoView({ behavior: 'smooth' });
    });

    copyBtn.addEventListener('click', () => {
        pixCode.select();
        document.execCommand('copy');
        copyBtn.innerText = "Copiado!";
        setTimeout(() => copyBtn.innerText = "Copiar", 2000);
    });
});

