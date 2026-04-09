// ==========================================
// 1. DỮ LIỆU BẢN ĐỒ VÀ HỒ SƠ CÔNG TRÌNH
// ==========================================
const projectData = [
    {
        id: 1, 
        name: "Nút giao An Phú", 
        lat: 10.799757, 
        lng: 106.751848, 
        color: "green", 
        budget: "3.408 tỷ VNĐ", 
        source: "Ngân sách Trung ương & Địa phương", 
        investor: "Ban QLDA Đầu tư Xây dựng công trình giao thông TP", 
        contractor: "Tổng công ty Xây dựng số 1 (CC1)", 
        supervisor: "Công ty Tư vấn Thiết kế GTVT (TEDI)",
        progressPercent: 65, 
        progressText: "65%",
        countdownText: "Dự kiến hoàn thành trong 120 ngày tới - Đang bám sát tiến độ."
    },
    {
        id: 2, 
        name: "Tuyến Metro số 1", 
        lat: 10.771968, 
        lng: 106.697858, 
        color: "orange", 
        budget: "43.700 tỷ VNĐ", 
        source: "Vốn ODA Nhật Bản & Ngân sách đối ứng", 
        investor: "Ban Quản lý Đường sắt đô thị (MAUR)", 
        contractor: "Liên danh Sumitomo - Cienco 6", 
        supervisor: "Liên danh tư vấn NJPT",
        progressPercent: 98, 
        progressText: "98%",
        countdownText: "Cảnh báo: Hiện đã chậm tiến độ thử nghiệm 45 ngày."
    },
    {
        id: 3, 
        name: "Cầu Thủ Thiêm 4", 
        lat: 10.748333, 
        lng: 106.726667, 
        color: "gray", 
        budget: "5.300 tỷ VNĐ", 
        source: "Hình thức đối tác công tư (PPP)", 
        investor: "Sở Giao thông Vận tải TP.HCM (đang chuẩn bị)", 
        contractor: "Chưa xác định", 
        supervisor: "Chưa xác định",
        progressPercent: 0, 
        progressText: "0%",
        countdownText: "Dự án đang trong giai đoạn lập hồ sơ, chưa khởi công."
    }
];

// ==========================================
// 2. KHỞI TẠO BẢN ĐỒ LEAFLET
// ==========================================
const map = L.map('map').setView([10.780, 106.720], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

const colorMap = { 'green': '#22c55e', 'orange': '#f97316', 'gray': '#94a3b8' };
const createIcon = (colorCode) => L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="color: ${colorCode}; font-size: 28px; text-shadow: 1px 1px 2px rgba(0,0,0,0.5);"><i class="fa-solid fa-location-dot"></i></div>`,
    iconSize: [30, 42], iconAnchor: [15, 42]
});

// Render Marker & Xử lý Click
projectData.forEach(p => {
    const marker = L.marker([p.lat, p.lng], { icon: createIcon(colorMap[p.color]) }).addTo(map);
    marker.bindTooltip(`<b>${p.name}</b>`, { direction: 'top', offset: [0, -30] });

    marker.on('click', () => {
        // Điền Hồ sơ "Túi tiền" & "Điểm mặt chỉ tên"
        document.getElementById('detail-name').textContent = p.name;
        document.getElementById('detail-budget').textContent = p.budget;
        document.getElementById('detail-source').textContent = p.source;
        document.getElementById('detail-investor').textContent = p.investor;
        document.getElementById('detail-contractor').textContent = p.contractor;
        document.getElementById('detail-supervisor').textContent = p.supervisor;
        
        // Điền Đồng hồ tiến độ
        document.getElementById('detail-countdown').textContent = p.countdownText;
        if (p.color === 'orange') {
            document.getElementById('detail-countdown').className = "text-sm font-semibold text-red-600";
        } else {
            document.getElementById('detail-countdown').className = "text-sm font-semibold text-slate-700";
        }

        // Xử lý thanh tiến độ
        const bar = document.getElementById('detail-progress-bar');
        bar.style.width = '0%';
        setTimeout(() => bar.style.width = p.progressPercent + '%', 50);
        bar.className = `h-3 rounded-full transition-all duration-1000 ${p.color === 'green' ? 'bg-green-500' : p.color === 'orange' ? 'bg-red-500' : 'bg-gray-400'}`;
        
        const progressText = document.getElementById('detail-progress-text');
        progressText.textContent = p.progressText;
        progressText.className = `text-sm font-bold ${p.color === 'green' ? 'text-green-600' : p.color === 'orange' ? 'text-red-600' : 'text-gray-500'}`;

        // Hiển thị khung và cuộn chuột
        const detailsContainer = document.getElementById('project-details');
        detailsContainer.classList.remove('hidden');
        detailsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ==========================================
// 3. XỬ LÝ FORM & ĐÁNH GIÁ SAO
// ==========================================
// Logic chọn sao đánh giá
const stars = document.querySelectorAll('.star-rating i');
const ratingInput = document.getElementById('rating-value');

stars.forEach(star => {
    star.addEventListener('click', (e) => {
        const rating = parseInt(e.target.getAttribute('data-rating'));
        ratingInput.value = rating;
        
        stars.forEach(s => {
            if (parseInt(s.getAttribute('data-rating')) <= rating) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });
    });
});

// Submit Form
document.getElementById('feedback-form').addEventListener('submit', (e) => {
    e.preventDefault(); 
    alert("Cảm ơn bạn! Phản hồi của bạn đã được ghi nhận thành công."); 
    
    // Reset form và sao
    e.target.reset();
    ratingInput.value = 0;
    stars.forEach(s => s.classList.remove('active'));
});

// ==========================================
// 4. LOGIC CHUYỂN TAB CỘT PHẢI
// ==========================================
function switchTab(tabName) {
    const isNews = tabName === 'news';
    
    // Đổi Style Buttons
    document.getElementById('tab-btn-news').className = `flex-1 py-3 text-sm font-semibold transition-colors border-b-2 ${isNews ? 'text-blue-600 border-blue-600 bg-slate-50' : 'text-slate-500 border-transparent hover:bg-slate-50'}`;
    document.getElementById('tab-btn-stats').className = `flex-1 py-3 text-sm font-semibold transition-colors border-b-2 ${!isNews ? 'text-blue-600 border-blue-600 bg-slate-50' : 'text-slate-500 border-transparent hover:bg-slate-50'}`;
    
    // Đổi Content
    document.getElementById('tab-content-news').classList.toggle('hidden', !isNews);
    document.getElementById('tab-content-stats').classList.toggle('hidden', isNews);
}

// ==========================================
// 5. THỐNG KÊ QUẢN LÝ ĐIỂM NÓNG
// ==========================================
const statsDatabase = {
    'week': {
        total: 184,
        projects: [
            { name: 'Vành Đai 3', count: 92, issue: 'Khói bụi liên tục', color: 'bg-red-500' },
            { name: 'Metro Số 2', count: 55, issue: 'Rung lắc nhà dân', color: 'bg-orange-500' },
            { name: 'Kênh Tham Lương', count: 37, issue: 'Chậm dọn rác', color: 'bg-yellow-500' }
        ]
    },
    'month': {
        total: 845,
        projects: [
            { name: 'Metro Số 2', count: 380, issue: 'Kẹt xe triền miên', color: 'bg-red-500' },
            { name: 'Vành Đai 3', count: 295, issue: 'Tiếng ồn đêm', color: 'bg-orange-500' },
            { name: 'Nút giao An Phú', count: 170, issue: 'Chậm đền bù', color: 'bg-yellow-500' }
        ]
    },
    'year': {
        total: 12450,
        projects: [
            { name: 'Cầu Thủ Thiêm 4', count: 5200, issue: 'Đội vốn / Sai phạm', color: 'bg-red-600' },
            { name: 'Metro Số 1', count: 4800, issue: 'Chậm trễ 10 năm', color: 'bg-red-500' },
            { name: 'Kênh Tham Lương', count: 2450, issue: 'Ô nhiễm mùi', color: 'bg-orange-500' }
        ]
    }
};

function renderStats(timeRange) {
    const data = statsDatabase[timeRange];
    const container = document.getElementById('hotspot-container');
    
    document.getElementById('stat-total').textContent = data.total.toLocaleString('vi-VN');
    container.innerHTML = '';

    data.projects.forEach(project => {
        const percent = Math.round((project.count / data.total) * 100);
        const isRedAlert = percent >= 40;
        const alertBadge = isRedAlert 
            ? `<span class="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded border border-red-200 font-bold ml-2 animate-pulse">CẢNH BÁO ĐỎ</span>` 
            : '';

        const html = `
            <div class="relative">
                <div class="flex justify-between items-end mb-1">
                    <span class="text-sm font-bold text-slate-700">${project.name} ${alertBadge}</span>
                    <span class="text-xs font-medium text-slate-500">${project.count} lượt (${percent}%)</span>
                </div>
                <div class="text-[10px] text-slate-400 mb-1">Vấn đề chính: <span class="text-slate-600 font-medium">${project.issue}</span></div>
                
                <div class="w-full bg-slate-100 rounded-full h-2.5 shadow-inner">
                    <div class="${project.color} h-2.5 rounded-full progress-bar-striped transition-all duration-1000" style="width: 0%" data-target="${percent}%"></div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });

    setTimeout(() => {
        container.querySelectorAll('.progress-bar-striped').forEach(bar => {
            bar.style.width = bar.getAttribute('data-target');
        });
    }, 100);
}

function changeTimeFilter(timeRange) {
    ['week', 'month', 'year'].forEach(t => {
        const btn = document.getElementById(`btn-filter-${t}`);
        if (t === timeRange) {
            btn.className = `flex-1 text-xs py-1.5 rounded bg-blue-500 text-white font-medium transition-all`;
        } else {
            btn.className = `flex-1 text-xs py-1.5 rounded text-slate-300 hover:text-white transition-all`;
        }
    });
    renderStats(timeRange);
}

// Khởi chạy mặc định
renderStats('week');