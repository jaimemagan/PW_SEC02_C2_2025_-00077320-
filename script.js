
document.addEventListener('DOMContentLoaded', function() {
    
    const toggleLayoutBtn = document.getElementById('toggleLayout');
    toggleLayoutBtn.addEventListener('click', function() {
        const citiesContainer = document.getElementById('citiesContainer');
        
       
        if (citiesContainer.classList.contains('vertical-layout')) {
            citiesContainer.classList.remove('vertical-layout');
            this.textContent = 'Cambiar a filas';
        } else {
            citiesContainer.classList.add('vertical-layout');
            this.textContent = 'Cambiar a columnas';
        }
    });

   
    const changeTitleBtn = document.getElementById('changeTitle');
    changeTitleBtn.addEventListener('click', function() {
        const headerTitle = document.querySelector('header h1');
        
       
        if (headerTitle.textContent === "University Demo") {
            headerTitle.textContent = "HTML & CSS: Curso práctico avanzado";
            this.textContent = 'Restaurar título';
        } else {
            headerTitle.textContent = "University Demo";
            this.textContent = 'Cambiar título';
        }
    });

   
    const changeColorBtn = document.getElementById('changeColor');
    changeColorBtn.addEventListener('click', function() {
        const titles = document.querySelectorAll('.column h2');
        const paragraphs = document.querySelectorAll('.column p');
        const allTexts = [...titles, ...paragraphs];
        
    
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    
        allTexts.forEach(text => {
            text.style.color = randomColor;
        });
        
       
        this.style.color = randomColor;
    });

   
    const addImageBtn = document.getElementById('addImage');
    addImageBtn.addEventListener('click', function() {
        const imageContainer = document.getElementById('imageContainer');

        if (imageContainer.querySelector('img')) {
            alert('Ya se ha agregado una imagen al footer');
            return;
        }
  
        const image = document.createElement('img');
        image.src = 'https://yt3.ggpht.com/a/AATXAJy1aNXmgeUlE8eNvp_K7J0P-3h3Itg6sd3SoA=s900-c-k-c0xffffffff-no-rj-mo';
        image.alt = 'Imagen de universidad';
        image.classList.add('footer-image');

        imageContainer.appendChild(image);
       
        this.disabled = true;
        this.textContent = 'Imagen agregada';
    });
});