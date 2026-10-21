// MOLLEN Interactive Script
document.addEventListener('DOMContentLoaded', () => {
  // Cart Logic
  let cartCount = 0;
  const cartBadge = document.getElementById('cartCountBadge');
  const toast = document.getElementById('mollenToast');

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  const addBtns = document.querySelectorAll('.btn-quick-add');
  addBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      const price = btn.getAttribute('data-price');
      cartCount++;
      cartBadge.textContent = cartCount;
      showToast(name + ' savatga qo\'shildi ($' + price + ')');
    });
  });

  // Filter Tabs
  const filterTabs = document.querySelectorAll('.tab-btn');
  const products = document.querySelectorAll('.product-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');
      products.forEach(p => {
        if (filter === 'all' || p.getAttribute('data-category') === filter) {
          p.style.display = 'flex';
        } else {
          p.style.display = 'none';
        }
      });
    });
  });

  // Momme Guide Selector
  const mommeBtns = document.querySelectorAll('.m-select');
  const mommeTitle = document.getElementById('mommeTitle');
  const mommeDesc = document.getElementById('mommeDesc');

  const mommeData = {
    '19': {
      title: '19 Momme — Kundalik Nafislik',
      desc: 'Yengil, nafas oluvchi va yozgi pijama hamda yengil ro\'mollar uchun eng qulay vazn. Teringizga salqinlik baxsh etadi.'
    },
    '22': {
      title: '22 Momme — Oltin Standart va Bardoshlilik',
      desc: 'Premium yotoq choyshablari uchun jahon standarti. 19 mommega nisbatan 20% ko\'proq ipak tolalari mavjud, yuvishga nihoyatda chidamli.'
    },
    '25': {
      title: '25 Momme — Ultra Kutyur va Hashamat',
      desc: 'Eng qalin va qirollik darajasidagi og\'ir ipak. Odatda faqat maxsus buyurtma asosida kastyumlar va lyuks yostiq jildlari uchun qo\'llaniladi.'
    }
  };

  mommeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      mommeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const val = btn.getAttribute('data-momme');
      if (mommeData[val]) {
        mommeTitle.textContent = mommeData[val].title;
        mommeDesc.textContent = mommeData[val].desc;
      }
    });
  });

  // VIP Consultation
  const btnVIP = document.getElementById('btnConsultation');
  if (btnVIP) {
    btnVIP.addEventListener('click', () => {
      const phone = prompt('VIP shaxsiy stilist maslahati uchun telefon raqamingizni qoldiring:');
      if (phone) {
        showToast('Rahmat! MOLLEN stilisti siz bilan tez orada bog\'lanadi.');
      }
    });
  }
});