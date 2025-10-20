const slides=document.querySelectorAll('.slid');
const nextbtn=document.querySelector('.nav.next');
const prevbtn=document.querySelector('.nav.prev');
const dotscontainer=document.querySelector('.dots');
let current=0;
slides.forEach((_,i)=>{
    const dot=document.createElement('div');
    dot.classList.add('dot');
    if(i===0) dot.classList.add('active');
    dot.addEventListener('click',()=>showslide(i));
    dotscontainer.appendChild(dot);
    
});

const dots=document.querySelectorAll('.dot');
function showslide(index){
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current=(index+slides.length)%slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
}

nextbtn.addEventListener('click',()=>showslide(current+1));
prevbtn.addEventListener('click',()=>showslide(current-1));

setInterval(()=>showslide(current+1),5000);
