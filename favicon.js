// ===== 站点 favicon（吉祥物）=====
// 各页面通用；子页面没有 <link id="favicon"> 时自动创建
(function() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');

    // Body
    x.fillStyle = '#1a1a2e';
    x.beginPath();
    x.ellipse(32, 34, 14, 18, 0, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = '#2a2a45';
    x.lineWidth = 1;
    x.stroke();

    // Horns
    x.fillStyle = '#2a2a45';
    x.beginPath();
    x.moveTo(22, 18);
    x.lineTo(18, 8);
    x.lineTo(24, 16);
    x.fill();
    x.beginPath();
    x.moveTo(42, 18);
    x.lineTo(46, 8);
    x.lineTo(40, 16);
    x.fill();

    // Eyes
    x.fillStyle = '#fff';
    x.beginPath();
    x.arc(27, 30, 3.5, 0, Math.PI * 2);
    x.fill();
    x.beginPath();
    x.arc(37, 30, 3.5, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = '#08080c';
    x.beginPath();
    x.arc(28, 30, 1.5, 0, Math.PI * 2);
    x.fill();
    x.beginPath();
    x.arc(38, 30, 1.5, 0, Math.PI * 2);
    x.fill();

    // Scarf with glow
    x.shadowColor = 'rgba(232, 69, 60, 0.5)';
    x.shadowBlur = 6;
    x.fillStyle = '#e8453c';
    x.fillRect(18, 42, 28, 5);
    x.fillRect(38, 42, 5, 10);
    x.shadowBlur = 0;

    let link = document.getElementById('favicon');
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        link.type = 'image/png';
        link.id = 'favicon';
        document.head.appendChild(link);
    }
    link.href = c.toDataURL();
})();
