// عناصر رئيسية
const openBooking = document.getElementById('openBooking');
const bookingModal = document.getElementById('bookingModal');
const closeModal = document.getElementById('closeModal');
const backTop = document.getElementById('backTop');
const COMPANY_WHATSAPP = "201068501058"; // غيره لرقم شركتك بصيغة دولية بدون +

/* فتح المودال */
if (openBooking) openBooking.addEventListener('click', ()=> {
  bookingModal.setAttribute('aria-hidden','false');
});

/* غلق المودال */
if (closeModal) closeModal.addEventListener('click', ()=> bookingModal.setAttribute('aria-hidden','true') );

/* غلق عند الضغط خارج الصندوق */
bookingModal.addEventListener('click', (e)=> { if (e.target === bookingModal) bookingModal.setAttribute('aria-hidden','true'); });

/* زر الرجوع لأعلى */
backTop.addEventListener('click', ()=> window.scrollTo({ top:0, behavior:'smooth' }));
backTop.style.display = 'none';

/* إرسال من المودال عبر واتساب */
document.getElementById('sendWhats').addEventListener('click', ()=> {
  const name = document.getElementById('b-name').value.trim();
  const phone = document.getElementById('b-phone').value.trim();
  const service = document.getElementById('b-service').value.trim();
  const address = document.getElementById('b-address').value.trim();
  if (!name || !phone || !service) { alert('من فضلك املأ الاسم والرقم ونوع الخدمة'); return; }

  const text = encodeURIComponent(👋 مرحبًا، أنا ${name}%0A📞 ${phone}%0A🧾 الخدمة: ${service}%0A📍 ${address});
  const url = https://wa.me/${COMPANY_WHATSAPP}?text=${text};
  showTempMessage('✅ جاري فتح واتساب...');
  setTimeout(()=> { bookingModal.setAttribute('aria-hidden','true'); window.open(url,'_blank'); }, 1200);
});

/* نموذج التواصل الداخلي - إرسال عبر الموقع (محلياً) */
document.getElementById('contactForm').addEventListener('submit', (e)=> {
  e.preventDefault();
  showTempMessage('✅ تم استلام رسالتك. سنتواصل معك قريباً.');
  e.target.reset();
});

/* زر الإرسال عبر واتساب في الفورم */
document.getElementById('sendWhatsInline').addEventListener('click', ()=> {
  const name = document.getElementById('cf-name').value.trim();
  const phone = document.getElementById('cf-phone').value.trim();
  const service = document.getElementById('cf-service').value.trim();
  const notes = document.getElementById('cf-notes').value.trim();
  if (!name || !phone || !service) { alert('اكمل الاسم والرقم ونوع الخدمة'); return; }
  const text = encodeURIComponent(👋 مرحبًا، أنا ${name}%0A📞 ${phone}%0A🧾 الخدمة: ${service}%0A📍 ${notes});
  showTempMessage('✅ جاري فتح واتساب...');
  setTimeout(()=> window.open(https://wa.me/${COMPANY_WHATSAPP}?text=${text},'_blank'), 800);
});

/* رسالة مؤقتة صغيرة */
function showTempMessage(txt) {
  const el = document.createElement('div');
  el.innerText = txt;
  Object.assign(el.style, {
    position:'fixed', bottom:'90px', right:'20px', background:'#28a745', color:'#fff',
    padding:'12px 16px', borderRadius:'10px', zIndex:20000, boxShadow:'0 8px 18px rgba(0,0,0,0.4)'
  });
  document.body.appendChild(el);
  setTimeout(()=> el.remove(), 2000);
}

/* إظهار زر العودة للأعلى عند التمرير */
window.addEventListener('scroll', ()=> {
  if (window.scrollY > 450) backTop.style.display = 'flex'; else backTop.style.display = 'none';
});
// ــ تأكّد DOM جاهز ــ
document.addEventListener('DOMContentLoaded', () => {
  // حدد الزر (جرب بـ id أولاً ثم صنف كنسخة احتياط)
  const backTop = document.getElementById('backTop') || document.querySelector('.float-btn.top');

  if (!backTop) {
    console.warn('زر العودة غير موجود (id="backTop" أو class="float-btn top").');
    return;
  }

  // اضف ستايل يساعد اللمس اذا محتاج
  backTop.style.cursor = 'pointer';
  backTop.style.userSelect = 'none';
  backTop.style.touchAction = 'manipulation'; // يحسن الاستجابة على الموبايل

  // اضف حدث النقر (works for click & touch)
  backTop.addEventListener('click', (e) => {
    e.preventDefault();
    // نرجع لأعلى بسلاسة
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // اجعل الزر يظهر/يختفي اعتمادا على التمرير
  function toggleBackTop() {
    if (window.scrollY > 450) {
      backTop.style.display = 'flex';
    } else {
      backTop.style.display = 'none';
    }
  }
  // تهيئة
  toggleBackTop();
  window.addEventListener('scroll', toggleBackTop);
});