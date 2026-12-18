window.addEventListener('DOMContentLoaded', domloaded);
    function domloaded() {

    letcurrentPageLi = document.querySelector('nav li[aria-current="page"]');
    letcurrentPagelink = currentPageLi.firstElementChild;
    currentPageLink.style.color = '#808090';
    currentPagelink.innerHTML += ' (YOU ARE HERE)';

     // for figure section resize
     resizefigureSections();
    window.addEventListener( "resize", resizefigureSections);

    // for random image
    let randomizeImageButton = document.querySelector('#randomizeImage');
    if (randomizeImageButton)
        randomizeImage();
    randomizeImageButton.addEventListener("click", randomizeImage);
}

function resizefigureSections() {
    figureSections = document.querySelectorAll(',figureSection');
    figureSections.forEach(figureSection =>{
      figureSection.style.height = 'initial';
      let  figureImg = figureSection.querySelector('.figure-image');
      let minHeigt = Math.max(figureImg.offsetlleHeight, figureSection.image);
      figureSection.style.height = '$(minheight)px';
        
});
}

function randomizeImage() {
    let randomImage = document.querySelector('randomizeImage');
    const imageSet = ['horizon1.png', 'horizon2.png'];
    randomImage.src = imageSet[Math.floor(Math.random() * imageSet.length)];
    // randomize width between 25vw and 75vw
    let randomImageContainer = document.querySelector('#randomImageContainer');
    randomImageContainer.style.width = `${Math.floor(Math.random() * 50 + 25)}%`;
    // update image on page
    let randomImagesrc = document.querySelector('#randomImageInfo');
    randomImagesrc.innerHTML = String(randomImage.src).split('/').at(-1);
    let randomImageWidth = document.querySelector('#randomImageWidth');
    randomImageWidth.innerHTML = String(randomImageContainer.style.width);

}
