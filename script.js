document.addEventListener("DOMContentLoaded", () => {
  // عناصر Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const closeBtn = document.querySelector(".lightbox .close");

  // صور البورتفوليو — نبحث في أكثر من حالة (.portfolio-item img , .swiper-slide img)
  const portfolioImages = document.querySelectorAll(
    ".portfolio-item img, .portfolio-slider .swiper-slide img, .portfolio-grid .portfolio-item img"
  );

  // أزرار الزوم (لو موجودة في الـ HTML)
  const zoomInBtn = document.getElementById("zoom-in");
  const zoomOutBtn = document.getElementById("zoom-out");

  // حالة التكبير والتحريك
  let scale = 1;
  let translateX = 0;
  let translateY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;

  // دالة تطبق التحويل (translate + scale) على الصورة
  function applyTransform() {
    if (!lightboxImg) return;
    lightboxImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
  }

  // دالة تغير قيمة الـ scale مع ضبط حدود وقيمة افتراضية
  function setScale(newScale, resetTranslate = false) {
    scale = Math.max(0.2, Math.min(3, Number(newScale.toFixed(2))));
    if (resetTranslate) {
      translateX = 0;
      translateY = 0;
    }
    applyTransform();
  }

  // إذا ما فيش صور، نختم على طول (ما يطلعش error)
  if (!portfolioImages || portfolioImages.length === 0) {
    // ما فيش صور — ممكن يكون اسم الكلاس مختلف عندك، فشيك الاسماء
    // console.log('No portfolio images found.');
    return;
  }

  // لما المستخدم يدوس على صورة في البورتفوليو
  portfolioImages.forEach((img) => {
    img.addEventListener("click", () => {
      // نحاول نجيب عنوان ووصف من أقرب .portfolio-item أو من بيانات data-*
      const parent =
        img.closest(".portfolio-item") ||
        img.closest(".swiper-slide") ||
        img.parentElement;
      const title = parent
        ? parent.dataset.title ||
          parent.querySelector(".portfolio-info h3")?.textContent ||
          img.alt ||
          ""
        : img.alt || "";
      const desc = parent ? parent.dataset.desc || "" : "";

      // نعرض الصورة في اللايتبوكس
      if (lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;

        // reset للزوم والتحريك
        setScale(1, true);

        // ensure origin center so scale from center
        lightboxImg.style.transformOrigin = "center center";
        lightbox.style.display = "flex";
      }
    });
  });

  // اغلاق اللايتبوكس
  closeBtn?.addEventListener("click", () => {
    if (lightbox) lightbox.style.display = "none";
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.style.display = "none";
  });

  // أزرار الزوم (لو موجودة)
  zoomInBtn?.addEventListener("click", () => setScale(scale + 0.2));
  zoomOutBtn?.addEventListener("click", () => setScale(scale - 0.2));

  // تكبير/تصغير بعجلة الماوس فوق الصورة
  lightboxImg?.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.08 : 0.08;
      setScale(scale + delta);
    },
    { passive: false }
  );

  // --- سحب الصورة (pan) ---
  lightboxImg?.addEventListener("mousedown", (e) => {
    if (scale <= 1) return; // لو مش مكبرة، مفيش سحب
    isDragging = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
    lightboxImg.style.cursor = "grabbing";
    e.preventDefault();
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    translateX = e.clientX - startX;
    translateY = e.clientY - startY;
    applyTransform();
  });

  window.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    lightboxImg.style.cursor = "grab";
  });

  // لو المفتاح Escape مضغوط، نقفل اللايتبوكس
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.style.display === "flex") {
      lightbox.style.display = "none";
    }
  });
});
// تحديد العناصر
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
  // فتح/إغلاق القائمة
  navbar.classList.toggle("active");

  // تغيير شكل الأيقونة
  if (menuIcon.classList.contains("fa-bars")) {
    menuIcon.classList.replace("fa-bars", "fa-xmark");
  } else {
    menuIcon.classList.replace("fa-xmark", "fa-bars");
  }
});
