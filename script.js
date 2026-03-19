const button = document.querySelector('.container__button');
const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

button.addEventListener('click', loadImages);

async function loadImages() {

  for (let i = 0; i < 3; i++) {

    const paw = document.createElement("img");

    paw.src = "./img/icon.png";
    paw.classList.add("paw-print");

    paw.style.left = Math.random() * window.innerWidth + "px";
    paw.style.top = Math.random() * window.innerHeight + "px";

    document.body.appendChild(paw);

    setTimeout(() => paw.remove(), 2000);
  }

  loader.classList.remove('hidden');

  try {

    const response = await fetch(
      'https://api.thedogapi.com/v1/images/search?limit=10'
    );

    const data = await response.json();

    const images = data.map(dog => dog.url);

    renderImages(images);

  } catch (error) {

    console.log('Ошибка загрузки:', error);

  } finally {

    loader.classList.add('hidden');

  }

}

function renderImages(images) {

  gallery.innerHTML = '';

  images.forEach((url) => {

    const img = document.createElement('img');

    img.src = url;
    img.classList.add('gallery__img');

    gallery.append(img);

  });

}