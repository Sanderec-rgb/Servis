// Datos fijos de restaurantes con imágenes locales
const restaurants = [
    {
        id: 1,
        name: "Vista Mar",
        description: "Restaurante 5 Estrella, gastronomía, nacional internacional, Premium. Disfruta de las mejores vistas al mar con una experiencia culinaria inolvidable.",
        address: "Av. Costera 123, Ciudad",
        image: "img/vista-mar.jpg"
    },
    {
        id: 2,
        name: "La Terraza",
        description: "Cocina mediterránea con ingredientes frescos y locales. Ambiente acogedor perfecto para cenas románticas o reuniones familiares.",
        address: "Calle Principal 456, Ciudad",
        image: "img/la-terraza.jpg"
    },
    {
        id: 3,
        name: "El Rincón Italiano",
        description: "Auténtica cocina italiana con pasta casera y pizzas al horno de leña. El sabor de Italia en el corazón de la ciudad.",
        address: "Plaza Central 789, Ciudad",
        image: "img/rincon-italiano.jpg"
    },
    {
        id: 4,
        name: "Sabor Oriental",
        description: "Especialidades asiáticas con un toque moderno. Sushi fresco, platos tailandeses y chinos preparados por chefs expertos.",
        address: "Zona Comercial 101, Ciudad",
        image: "img/sabor-oriental.jpg"
    },
    {
        id: 5,
        name: "Carnes & Brasas",
        description: "Parilla argentina con las mejores carnes y cortes premium. Ambiente rústico y servicio excepcional para los amantes de la buena carne.",
        address: "Av. Gastronómica 202, Ciudad",
        image: "img/carnes-brasas.jpg"
    },
    {
        id: 6,
        name: "Delicias Veganas",
        description: "Cocina 100% vegetal creativa y nutritiva. Demostramos que la comida vegana puede ser deliciosa, colorida y satisfactoria.",
        address: "Barrio Verde 303, Ciudad",
        image: "img/delicias-veganas.jpg"
    },
    {
        id: 7,
        name: "Mariscos del Puerto",
        description: "Pescados y mariscos frescos directamente del puerto. Especialidades en ceviches y platos tradicionales de la costa.",
        address: "Zona Portuaria 404, Ciudad",
        image: "img/mariscos-puerto.jpg"
    },
    {
        id: 8,
        name: "Dulce Tentación",
        description: "Repostería artesanal y café de especialidad. El lugar perfecto para desayunos, meriendas y postres exquisitos.",
        address: "Calle Dulce 505, Ciudad",
        image: "img/dulce-tentacion.jpg"
    }
];

// Función para cargar los restaurantes en la página
function loadRestaurants(containerId, restaurantList) {
    const container = document.getElementById(containerId);
    
    if (!container) return;
    
    container.innerHTML = '';
    
    if (restaurantList.length === 0) {
        container.innerHTML = '<p class="no-results">No se encontraron restaurantes</p>';
        return;
    }
    
    restaurantList.forEach(restaurant => {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        
        card.innerHTML = `
            <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-image" onerror="this.src='img/placeholder.jpg'">
            <div class="restaurant-info">
                <h3 class="restaurant-name">${restaurant.name}</h3>
                <p class="restaurant-description">${restaurant.description}</p>
                <div class="restaurant-address">
                    <i><i class="fa-solid fa-map-location-dot"></i></i> ${restaurant.address}
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Función para buscar restaurantes
function searchRestaurants(query) {
    const normalizedQuery = query.toLowerCase().trim();
    
    if (normalizedQuery === '') {
        return restaurants;
    }
    
    return restaurants.filter(restaurant => 
        restaurant.name.toLowerCase().includes(normalizedQuery)
    );
}

// Funcionalidad para el menú móvil
function setupMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (!menuBtn || !nav) return;
    
    menuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
    
    // Cerrar menú al hacer clic fuera de él
    document.addEventListener('click', (e) => {
        if (!e.target.closest('nav') && !e.target.closest('.mobile-menu-btn')) {
            nav.classList.remove('active');
        }
    });
}

// Configurar formulario de nuevo restaurante
function setupNewRestaurantForm() {
    const form = document.getElementById('new-restaurant-form');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('restaurant-name').value;
        const description = document.getElementById('restaurant-description').value;
        const address = document.getElementById('restaurant-address').value;
        const imageInput = document.getElementById('restaurant-image');
        
        // Obtener el archivo de imagen
        const imageFile = imageInput.files[0];
        
        if (!imageFile) {
            alert('Por favor, selecciona una imagen para el restaurante');
            return;
        }
        
        // Crear URL local para la imagen
        const imageUrl = URL.createObjectURL(imageFile);
        
        // Crear nuevo restaurante
        const newRestaurant = {
            id: restaurants.length + 1,
            name,
            description,
            address,
            image: imageUrl
        };
        
        // Agregar a la lista (en una aplicación real, se enviaría al servidor)
        restaurants.push(newRestaurant);
        
        // Mostrar mensaje de éxito
        alert('Restaurante agregado exitosamente');
        
        // Limpiar formulario
        form.reset();
        
        // Redirigir a la página de inicio
        window.location.href = 'index.html';
    });
}

// Configurar búsqueda
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    
    if (!searchInput || !searchButton) return;
    
    const performSearch = () => {
        const query = searchInput.value;
        const results = searchRestaurants(query);
        loadRestaurants('search-results', results);
    };
    
    searchButton.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Cargar todos los restaurantes al inicio
    loadRestaurants('search-results', restaurants);
}

// Inicializar la página según la URL actual
function initializePage() {
    const currentPage = window.location.pathname.split('/').pop();
    
    // Configurar elementos comunes
    setupMobileMenu();
    
    // Configurar elementos específicos de cada página
    if (currentPage === 'index.html' || currentPage === '' || currentPage === 'directorio-restaurantes/') {
        // Página de inicio
        loadRestaurants('restaurants-container', restaurants);
    } else if (currentPage === 'search.html') {
        // Página de búsqueda
        setupSearch();
    } else if (currentPage === 'new-restaurant.html') {
        // Página nuevo restaurante
        setupNewRestaurantForm();
    }
}

// Inicializar la aplicación cuando la página esté lista
document.addEventListener('DOMContentLoaded', initializePage);