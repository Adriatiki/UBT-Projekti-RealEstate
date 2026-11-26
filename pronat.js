const properties = [
    { id: 1, title: "Shtepi Moderne", price: 530000, bedrooms: 3, image: "shtepia1.jpg", link: "shtepimoderne.html" },
    { id: 2, title: "Apartment Luksoz", price: 450000, bedrooms: 4, image: "shtepia2.jpg", link: "apartamentluksoz.html" },
    { id: 4, title: "Shtepi Klasike", price: 222000, bedrooms: 2, image: "shtepia3.jpg", link: "shtepiaklasike.html" },
    { id: 5, title: "Shtepi Luksoze", price: 150000, bedrooms: 2, image: "shtepia4.jpg", link: "shtepialuksoze.html" },
    { id: 5, title: "Shtepi Klasike", price: 260000, bedrooms: 1, image: "shtepia5.jpg", link: "shtepiluksoze.html" },
    { id: 5, title: "Shtepi Moderne", price: 490000, bedrooms: 3, image: "shtepia6.jpg", link: "shtepiamoderne.html" },
    ]

function updatePropertyList(filter = {}) {
    const propertyGrid = document.getElementById('property-grid');
    propertyGrid.innerHTML = ''; 

    const filteredProperties = properties.filter(property => {
        let matches = true;

        if (filter.price && property.price > filter.price) {
            matches = false;
        }

        if (filter.bedrooms && property.bedrooms !== parseInt(filter.bedrooms)) {
            matches = false;
        }

        return matches;
    });

    filteredProperties.forEach(property => {
        const propertyCard = document.createElement('div');
        propertyCard.classList.add('property-card');

        propertyCard.innerHTML = `
            <a href="${property.link}">
                <img src="${property.image}" alt="${property.title}">
            </a>
            <h3>${property.title}</h3>
            <p>${property.bedrooms} Bedrooms</p>
            <p class="price">$${property.price.toLocaleString()}</p>
        `;
        propertyGrid.appendChild(propertyCard);
    });
    }

document.getElementById('price-range').addEventListener('input', function () {
    const priceLabel = document.getElementById('price-label');
    priceLabel.textContent = `$${this.value}`;
});

document.getElementById('filter-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const price = document.getElementById('price-range').value;
    const bedrooms = document.getElementById('bedrooms').value;

    updatePropertyList({ price, bedrooms });
});

updatePropertyList();
