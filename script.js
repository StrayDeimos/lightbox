const images = [
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8OW31fwYxa3ybJYD8L3-ISrDGTvjn9YqH7LCVHLAu0EkuezdwW2ev8Rp1&s=10",
    title: "Legend",
    tag: "singer",
  },
  {
    src: "https://images.photowall.com/products/69485/elvis-presley-6.jpg?h=699&q=85",
    title: "Cool picture",
    tag: "singer",
  },
  {
    src: "https://cdn.artphotolimited.com/images/5b9fc1ecac06024957be8806/1000x1000/elvis-presley.jpg",
    title: "Elvis singing",
    tag: "singer",
  },
];

document.querySelector(".filter-container").innerHTML = `
    <article class="card">
    <img
            src="${images[1].src}"
            alt="some elvis presley"
            />
        <h3 class="card-title">${images[1].title}</h3>
        <span class="card-tag">${images[1].tag}</span>
    </article>
            


`;

images.forEach((image) => {
  document.querySelector(".filter-container").innerHTML += `
    <article class="card">
    <img
            srcs="${image.src}"
            alt="mr elvis"
        />
    ${image.title}
        <h3 class="card-title">${images.title}</h3>
        <span class="card-tag">${images.tag}</span>
    </article>
    `;
});
