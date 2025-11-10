let modal = document.getElementById('modal');
let modalImg = document.getElementById('modalImg');
let gallery=document.getElementById('gallery');
let caption=document.getElementById('caption');
let close=document.querySelector('.close')
let prev=document.getElementById('prev');
let next=document.getElementById('next');
let photos=[];
let current=0;
fetch("gal.json").then(res=>res.json()).then(data=>{photos=data;showGallery();})
.catch(err=>{console.log('ЕБ ТВАЮ МАТЬ,Анатолий',err);});
function showGallery(){
    photos.forEach((item,index)=>{
        let figure=document.createElement('figure');
        let img=document.createElement('img');
        let figcaption=document.createElement('figcaption');
        img.src=item.src;
        img.alt=item.alt;
        img.className="thumb";
        figcaption.textContent=item.caption;
        figure.appendChild(img);
        figure.appendChild(figcaption);
        gallery.appendChild(figure);

        img.addEventListener('click',()=>{
            openModal(index)
        })
    })
}
function openModal(index){
    modal.style.display="flex";
    modalImg.src=photos[index].src;
    caption.textContent=photos[index].caption;
    current=index;
}
close.onclick=()=>modal.style.display="none";
prev.onclick=()=>{
    current=(current-1+photos.length)%photos.length;
    openModal(current);
};
next.onclick=()=>{
    current=(current+1)%photos.length;
    openModal(current);
};
modal.onclick=e=>{
 if(e.target===modal)modal.style.display='none';   
};
document.addEventListener('keydown',e=>{
   if(modal.style.display=="flex"){
       if(e.key==="ArrowLeft")prev.click();
       if(e.key==="ArrowRight")next.click();
       if(e.key==="Escape")close.click();
   } 
});
