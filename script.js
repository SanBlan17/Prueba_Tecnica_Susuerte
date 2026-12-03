const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('.main-navigation');

if (menuToggle && mainNavigation) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-controls', mainNavigation.id);
    menuToggle.setAttribute('aria-label', 'Abrir menú');

    menuToggle.addEventListener('click', () => {
        const menuIsOpen = menuToggle.getAttribute('aria-expanded') === 'true';

        menuToggle.setAttribute('aria-expanded', String(!menuIsOpen));
        menuToggle.setAttribute('aria-label', menuIsOpen ? 'Abrir menú' : 'Cerrar menú');
        mainNavigation.classList.toggle('menu-open', !menuIsOpen);
    });

    mainNavigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Abrir menú');
            mainNavigation.classList.remove('menu-open');
        });
    });
}

const servicesGrid = document.querySelector('#services-grid');
const categoryFilter = document.querySelector('#category-filter');
const locationsList = document.querySelector('#locations-list');
const municipalityFilter = document.querySelector('#municipality-filter');
const partnerMunicipality = document.querySelector('#partner-municipality');

let services = [];
let locations = [];

async function fetchJsonArray(fileName) {
    const response = await fetch(fileName);

    if (!response.ok) {
        throw new Error(`No fue posible cargar ${fileName}: HTTP ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
        throw new Error(`${fileName} debe contener una lista de elementos.`);
    }

    return data;
}

function validateServiceData(data) {
    const isValid = data.every((service) => (
        service
        && typeof service.id === 'string'
        && typeof service.nombre === 'string'
        && typeof service.categoria === 'string'
        && typeof service.descripcion === 'string'
        && typeof service.nuevo === 'boolean'
    ));

    if (!isValid) {
        throw new Error('servicios.json contiene un servicio con datos incompletos o inválidos.');
    }
}

function validateLocationData(data) {
    const isValid = data.every((location) => (
        location
        && typeof location.nombre === 'string'
        && typeof location.municipio === 'string'
        && typeof location.direccion === 'string'
        && typeof location.horario === 'string'
        && Array.isArray(location.servicios)
        && location.servicios.every((serviceId) => typeof serviceId === 'string')
    ));

    if (!isValid) {
        throw new Error('puntos-de-venta.json contiene un punto con datos incompletos o inválidos.');
    }
}

function showDataMessage(container, message, type) {
    if (!container) {
        return;
    }

    const paragraph = document.createElement('p');
    paragraph.className = `data-message${type ? ` data-message-${type}` : ''}`;
    paragraph.textContent = message;
    container.replaceChildren(paragraph);
}

function appendTextElement(parent, tagName, className, text) {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    element.textContent = text;
    parent.append(element);
    return element;
}

function populateCategoryFilter() {
    if (!categoryFilter) {
        return;
    }

    const categories = [...new Set(services.map((service) => service.categoria))]
        .sort((first, second) => first.localeCompare(second, 'es'));

    categoryFilter.replaceChildren(new Option('Todas las categorías', 'todos'));
    categories.forEach((category) => {
        categoryFilter.add(new Option(category, category));
    });
}

function renderServices() {
    if (!servicesGrid) {
        return;
    }

    const selectedCategory = categoryFilter ? categoryFilter.value : 'todos';
    const visibleServices = services.filter((service) => (
        selectedCategory === 'todos' || service.categoria === selectedCategory
    ));

    if (visibleServices.length === 0) {
        showDataMessage(
            servicesGrid,
            services.length === 0
                ? 'No hay servicios disponibles por el momento.'
                : 'No encontramos servicios para esta categoría.',
            'info',
        );
        return;
    }

    const cards = visibleServices.map((service) => {
        const card = document.createElement('article');
        card.className = 'service-card';
        card.append(document.createElement('h3'));
        card.lastElementChild.textContent = service.nombre;
        appendTextElement(card, 'p', '', service.descripcion);
        appendTextElement(card, 'p', 'service-category', service.categoria);

        if (service.nuevo) {
            appendTextElement(card, 'span', 'service-badge', 'Nuevo');
        }

        return card;
    });

    servicesGrid.replaceChildren(...cards);
}

function populateMunicipalityOptions() {
    const municipalities = [...new Set(locations.map((location) => location.municipio))]
        .sort((first, second) => first.localeCompare(second, 'es'));

    if (municipalityFilter) {
        municipalityFilter.replaceChildren(new Option('Todos los municipios', 'todos'));
        municipalities.forEach((municipality) => {
            municipalityFilter.add(new Option(municipality, municipality));
        });
    }

    if (partnerMunicipality) {
        partnerMunicipality.replaceChildren(new Option('Selecciona tu municipio', ''));
        municipalities.forEach((municipality) => {
            partnerMunicipality.add(new Option(municipality, municipality));
        });
    }
}

function renderLocations() {
    if (!locationsList) {
        return;
    }

    const selectedMunicipality = municipalityFilter ? municipalityFilter.value : 'todos';
    const visibleLocations = locations.filter((location) => (
        selectedMunicipality === 'todos' || location.municipio === selectedMunicipality
    ));

    if (visibleLocations.length === 0) {
        showDataMessage(
            locationsList,
            locations.length === 0
                ? 'No hay puntos de venta disponibles por el momento.'
                : 'No encontramos puntos de venta en este municipio.',
            'info',
        );
        return;
    }

    const serviceNames = new Map(services.map((service) => [service.id, service.nombre]));
    const cards = visibleLocations.map((location) => {
        const card = document.createElement('article');
        card.className = 'location-card';
        appendTextElement(card, 'h3', '', location.nombre);

        const address = document.createElement('address');
        address.textContent = location.direccion;
        card.append(address);

        appendTextElement(card, 'p', 'location-municipality', location.municipio);
        appendTextElement(card, 'p', 'location-hours', `Horario: ${location.horario}`);
        appendTextElement(card, 'p', 'location-services-title', 'Servicios disponibles:');

        const serviceList = document.createElement('div');
        serviceList.className = 'location-services';
        location.servicios.forEach((serviceId) => {
            const serviceName = serviceNames.get(serviceId) || serviceId;
            appendTextElement(serviceList, 'span', '', serviceName);
        });
        card.append(serviceList);

        return card;
    });

    locationsList.replaceChildren(...cards);
}

if (categoryFilter) {
    categoryFilter.addEventListener('change', renderServices);
}

if (municipalityFilter) {
    municipalityFilter.addEventListener('change', renderLocations);
}

async function loadPageData() {
    const [servicesResult, locationsResult] = await Promise.allSettled([
        fetchJsonArray('servicios.json'),
        fetchJsonArray('puntos-de-venta.json'),
    ]);

    if (servicesResult.status === 'fulfilled') {
        try {
            validateServiceData(servicesResult.value);
            services = servicesResult.value;
            populateCategoryFilter();
            renderServices();
        } catch (error) {
            console.error('Error al preparar los servicios:', error);
            showDataMessage(servicesGrid, 'No fue posible mostrar los servicios. Intenta de nuevo más tarde.', 'error');
            if (categoryFilter) {
                categoryFilter.disabled = true;
            }
        }
    } else {
        console.error('Error al cargar servicios.json:', servicesResult.reason);
        showDataMessage(servicesGrid, 'No fue posible cargar los servicios. Intenta de nuevo más tarde.', 'error');
        if (categoryFilter) {
            categoryFilter.disabled = true;
        }
    }

    if (locationsResult.status === 'fulfilled') {
        try {
            validateLocationData(locationsResult.value);
            locations = locationsResult.value;
            populateMunicipalityOptions();
            renderLocations();
        } catch (error) {
            console.error('Error al preparar los puntos de venta:', error);
            showDataMessage(locationsList, 'No fue posible mostrar los puntos de venta. Intenta de nuevo más tarde.', 'error');
            if (municipalityFilter) {
                municipalityFilter.disabled = true;
            }
            if (partnerMunicipality) {
                partnerMunicipality.disabled = true;
            }
        }
    } else {
        console.error('Error al cargar puntos-de-venta.json:', locationsResult.reason);
        showDataMessage(locationsList, 'No fue posible cargar los puntos de venta. Intenta de nuevo más tarde.', 'error');
        if (municipalityFilter) {
            municipalityFilter.disabled = true;
        }
        if (partnerMunicipality) {
            partnerMunicipality.disabled = true;
        }
    }
}

const partnerForm = document.querySelector('#partner-form');

if (partnerForm) {
    const nameInput = partnerForm.querySelector('#partner-name');
    const idInput = partnerForm.querySelector('#partner-id');
    const municipalityInput = partnerForm.querySelector('#partner-municipality');
    const emailInput = partnerForm.querySelector('#partner-email');
    const phoneInput = partnerForm.querySelector('#partner-phone');
    const storeInputs = [...partnerForm.querySelectorAll('input[name="tiene-local"]')];
    const consentInput = partnerForm.querySelector('#partner-data-consent');
    const confirmation = partnerForm.querySelector('#partner-form-confirmation');

    partnerForm.noValidate = true;

    const validationFields = [
        {
            controls: [nameInput],
            error: partnerForm.querySelector('#partner-name-error'),
            errorMessage: () => (
                nameInput.value.trim() ? '' : 'Escribe tu nombre completo.'
            ),
        },
        {
            controls: [idInput],
            error: partnerForm.querySelector('#partner-id-error'),
            errorMessage: () => {
                if (!idInput.value) {
                    return 'Escribe tu cédula.';
                }
                return /^\d{6,10}$/.test(idInput.value)
                    ? ''
                    : 'La cédula debe tener entre 6 y 10 números.';
            },
        },
        {
            controls: [municipalityInput],
            error: partnerForm.querySelector('#partner-municipality-error'),
            errorMessage: () => (
                municipalityInput.value ? '' : 'Selecciona tu municipio.'
            ),
        },
        {
            controls: [emailInput],
            error: partnerForm.querySelector('#partner-email-error'),
            errorMessage: () => {
                if (!emailInput.value.trim()) {
                    return 'Escribe tu correo electrónico.';
                }
                return emailInput.validity.valid ? '' : 'Escribe un correo electrónico válido.';
            },
        },
        {
            controls: [phoneInput],
            error: partnerForm.querySelector('#partner-phone-error'),
            errorMessage: () => {
                if (!phoneInput.value) {
                    return 'Escribe tu celular.';
                }
                return /^3\d{9}$/.test(phoneInput.value)
                    ? ''
                    : 'El celular debe tener 10 dígitos y empezar por 3.';
            },
        },
        {
            controls: storeInputs,
            error: partnerForm.querySelector('#partner-store-error'),
            errorMessage: () => (
                storeInputs.some((input) => input.checked)
                    ? ''
                    : 'Indica si tienes local comercial.'
            ),
        },
        {
            controls: [consentInput],
            error: partnerForm.querySelector('#partner-consent-error'),
            errorMessage: () => (
                consentInput.checked
                    ? ''
                    : 'Debes autorizar el tratamiento de tus datos personales.'
            ),
        },
    ];

    validationFields.forEach((field) => {
        if (field.error) {
            field.controls.forEach((control) => {
                const describedBy = control.getAttribute('aria-describedby');
                const errorId = field.error.id;
                if (!describedBy || !describedBy.split(/\s+/).includes(errorId)) {
                    control.setAttribute(
                        'aria-describedby',
                        [describedBy, errorId].filter(Boolean).join(' '),
                    );
                }
            });
        }
    });

    function validateField(field) {
        const message = field.errorMessage();

        if (field.error) {
            field.error.textContent = message;
        }
        field.controls.forEach((control) => {
            control.setAttribute('aria-invalid', String(Boolean(message)));
        });

        return !message;
    }

    let hasAttemptedSubmit = false;

    validationFields.forEach((field) => {
        field.controls.forEach((control) => {
            const eventName = control.type === 'radio' || control.type === 'checkbox' || control.tagName === 'SELECT'
                ? 'change'
                : 'input';

            control.addEventListener(eventName, () => {
                if (hasAttemptedSubmit) {
                    validateField(field);
                }
            });
        });
    });

    partnerForm.addEventListener('submit', (event) => {
        event.preventDefault();
        hasAttemptedSubmit = true;

        if (confirmation) {
            confirmation.textContent = '';
        }

        const invalidFields = validationFields.filter((field) => !validateField(field));

        if (invalidFields.length > 0) {
            invalidFields[0].controls[0].focus();
            return;
        }

        if (confirmation) {
            confirmation.textContent = '¡Gracias! Tu postulación fue validada. Esta demostración no envía datos a un servidor.';
        }

        partnerForm.reset();
        validationFields.forEach((field) => {
            if (field.error) {
                field.error.textContent = '';
            }
            field.controls.forEach((control) => {
                control.setAttribute('aria-invalid', 'false');
            });
        });
        hasAttemptedSubmit = false;
    });
}

loadPageData();