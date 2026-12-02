const searchicon1 = document.querySelector('#searchicon1');
const srchicon1 = document.querySelector('#srchicon1');
const search1 = document.querySelector('#searchinput1');

searchicon1.addEventListener("click", function(){
    search1.style.display = "flex";
    searchicon1.style.display = "none";
})

const searchicon2 = document.querySelector('#searchicon2');
const srchicon2 = document.querySelector('#srchicon2');
const search2 = document.querySelector('#searchinput2');

searchicon2.addEventListener("click", function(){
    search2.style.display = "flex";
    searchicon2.style.display = "none";
})

const bar = document.querySelector('.fa-bars');
const cross = document.querySelector('#hdcross');
const headerbar = document.querySelector('.headerbar');

bar.addEventListener("click", function(){
    setTimeout(()=>{
        cross.style.display = "block";
    },200);
    headerbar.style.right = "0%";
})

cross.addEventListener("click",function(){
    cross.style.display= "none";
    headerbar.style.right = "-100%";
})




const popupOverlay = document.getElementById('popupOverlay');
const openPopupBtn = document.getElementById('openPopup');
const closePopupBtn = document.getElementById('closePopup');

openPopupBtn.addEventListener('click', () => {
    popupOverlay.style.display = 'flex'; // Or 'block' if not using flexbox for centering
});

closePopupBtn.addEventListener('click', () => {
    popupOverlay.style.display = 'none';
});

// Optional: Close popup when clicking outside the content
popupOverlay.addEventListener('click', (event) => {
    if (event.target === popupOverlay) {
        popupOverlay.style.display = 'none';
    }
});


//cut cross btn

document.addEventListener('DOMContentLoaded', function(){
    const cutButton = document.getElementById('cutBtn');
    const elementToRemove = document.getElementById('elementToRemove');

    cutButton.addEventListener("click", function(){
        if(elementToRemove && elementToRemove.parentNode){
            elementToRemove.parentNode.removeChild(elementToRemove);
        }
    });
});


