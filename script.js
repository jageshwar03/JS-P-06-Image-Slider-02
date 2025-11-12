let images = document.querySelectorAll('.images')

images.forEach(image=>{
    image.addEventListener('click',()=>{
        image.classList.add('active')
    })
})

function removeclassList(){
    image.forEach(image=>{
        image.classList.remove('.active')
    })
}