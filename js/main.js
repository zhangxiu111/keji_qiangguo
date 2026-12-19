//轮播
const slides = document.querySelectorAll(".slide");
const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");
const dots = document.querySelectorAll(".dot");
let index = 0;
let timer = null;

function showSlide(i) {
  slides.forEach((item, n) => {
    item.classList.remove("active");
    dots[n].classList.remove("active");
  });
  slides[i].classList.add("active");
  dots[i].classList.add("active");
}
function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}
function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}
function autoPlay() {
  timer = setInterval(nextSlide, 3500);
}
if (slides.length) {
  showSlide(0);
  autoPlay();
  if(leftBtn) leftBtn.onclick = prevSlide;
  if(rightBtn) rightBtn.onclick = nextSlide;
  dots.forEach((dot, i) => {
    dot.onclick = () => {
      index = i;
      showSlide(index);
    };
  });
}

//回到顶部
const backTopBtn = document.getElementById("backTopBtn");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backTopBtn.style.display = "block";
  } else {
    backTopBtn.style.display = "none";
  }
});
if(backTopBtn){
  backTopBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
}

//滚动淡入
const fadeList = document.querySelectorAll(".fade");
const observer = new IntersectionObserver((arr) => {
  arr.forEach(item => {
    if (item.isIntersecting) {
      item.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });
fadeList.forEach(el => observer.observe(el));

//详情面板切换
function showDetail(id) {
  document.querySelectorAll(".detail-panel").forEach(panel=>panel.classList.remove("show"));
  const target = document.getElementById(id);
  if(target) target.classList.add("show");
}