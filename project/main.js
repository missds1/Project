const bannerElem = document.querySelector(".banner__wrapper");
const moviesWithBanner = movies.filter((movie) => movie.bannerImage);
const btnright = document.querySelector('.arrow-next')
const btnleft = document.querySelector('.arrow-prev')

let interval

let bannerI = 0

const setBanner = () => {
    bannerElem.style.backgroundImage = `url(${moviesWithBanner[bannerI].bannerImage})`;
}
setBanner()


function slaid() {
  
  interval = setInterval(() => {
    if (bannerI < moviesWithBanner.length - 1) bannerI++
    else bannerI = 0
    setBanner()
    }, 3000);
}
slaid()


btnright.addEventListener('click', () => {
    if (bannerI < moviesWithBanner.length - 1) bannerI++
    else bannerI = 0
    setBanner()
    clearInterval(interval)
    slaid()

})
btnleft.addEventListener('click', () => {
    if (bannerI <=0) bannerI = moviesWithBanner.length - 1
    else bannerI--
    setBanner()
})

const moviesWrapper = document.querySelector('.movies__inner')

movies.forEach((movie) => {
    moviesWrapper.innerHTML += `<div class="movie">
            <div class="movie__image">
              <div class="rating">${movie.rating}</div>
            </div>
            <div class="movie__info">
              <h3>${movie.name}</h3>
              <div class="stars">
                <img src="icons/star.png" alt="" />
                <img src="icons/star.png" alt="" />
                <img src="icons/star.png" alt="" />
                <img src="icons/star.png" alt="" />
                <img src="icons/star-empty.png" alt="" />
              </div>
              <p>
                ${movie.description}
              </p>
              <div class="movie__item">
                <span class="movie__item-title">Дата выхода:</span>
                <span>${movie.releaseDate}</span>
              </div>
              <div class="movie__item">
                <span class="movie__item-title">Жанр</span>
                <span>${movie.genres}</span>
              </div>
            </div>
          </div>`
})
