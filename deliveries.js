document.addEventListener('DOMContentLoaded', () => {
    // Données fictives (devraient être partagées via localStorage ou API)
    const drivers = [
        { id: 1, name: 'Maxime "Mad Max" Dubois' },
        { id: 2, name: 'Julie "Rocket" Lemoine' },
        { id: 3, name: 'Lucas "Ghost" Moreau' },
        { id: 4, name: 'Chloé "Phoenix" Martin' },
        { id: 5, name: 'Alex "Nomad" Petit' }
    ];

    let deliveries = [
        { id: 1, driverId: 2, date: '2023-10-26T10:00', start: 'Paris', destination: 'Lyon', distance: 450, revenue: 2500, status: 'Terminée' },
        { id: 2, driverId: 1, date: '2023-10-27T14:30', start: 'Marseille', destination: 'Bordeaux', distance: 645, revenue: 3200, status: 'Terminée' },
        { id: 3, driverId: 3, date: '2023-10-28T09:00', start: 'Lille', destination: 'Strasbourg', distance: 510, revenue: 2800, status: 'En cours' },
        { id: 4, driverId: 4, date: '2023-10-28T11:00', start: 'Nantes', destination: 'Toulouse', distance: 580, revenue: 3000, status: 'En cours' },
        { id: 5, driverId: 2, date: '2023-10-29T18:00', start: 'Lyon', destination: 'Genève', distance: 150, revenue: 1200, status: 'Terminée' }
    ];

    // DOM Elements
    const tableBody = document.getElementById('deliveries-table-body');
    const form = document.getElementById('delivery-form');
    const formTitle = document.getElementById('form-title');
    const deliveryIdInput = document.getElementById('delivery-id');
    const driverSelect = document.getElementById('driver');
    const cancelEditButton = document.getElementById('cancel-edit');
    const filterDriverSelect = document.getElementById('filter-driver');
    const filterDateInput = document.getElementById('filter-date');
    const filterStatusSelect = document.getElementById('filter-status');

    function getDriverName(driverId) {
        const driver = drivers.find(d => d.id == driverId);
        return driver ? driver.name : 'Inconnu';
    }

    function formatDate(dateString) {
        const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleString('fr-FR', options);
    }

    function renderTable() {
        tableBody.innerHTML = '';

        const driverFilter = filterDriverSelect.value;
        const dateFilter = filterDateInput.value;
        const statusFilter = filterStatusSelect.value;

        const filteredDeliveries = deliveries.filter(delivery => {
            const deliveryDate = delivery.date.split('T')[0];
            return (driverFilter === '' || delivery.driverId == driverFilter) &&
                   (dateFilter === '' || deliveryDate === dateFilter) &&
                   (statusFilter === '' || delivery.status === statusFilter);
        });

        if (filteredDeliveries.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center;">Aucune livraison ne correspond aux filtres.</td></tr>`;
            return;
        }

        filteredDeliveries.forEach(delivery => {
            const row = document.createElement('tr');
            row.dataset.id = delivery.id;
            row.innerHTML = `
                <td>${getDriverName(delivery.driverId)}</td>
                <td>${formatDate(delivery.date)}</td>
                <td>${delivery.start}</td>
                <td>${delivery.destination}</td>
                <td>${delivery.distance.toLocaleString('fr-FR')} km</td>
                <td>${delivery.revenue.toLocaleString('fr-FR')} €</td>
                <td><span class="status ${delivery.status.toLowerCase()}">${delivery.status}</span></td>
                <td>
                    <button class="action-btn edit-btn">Modifier</button>
                    <button class="action-btn delete-btn">Supprimer</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    function populateDriverSelects() {
        // Populate form dropdown
        driverSelect.innerHTML = '<option value="" disabled selected>Sélectionnez un chauffeur</option>';
        drivers.forEach(driver => {
            const option = document.createElement('option');
            option.value = driver.id;
            option.textContent = driver.name;
            driverSelect.appendChild(option);
        });

        // Populate filter dropdown
        filterDriverSelect.innerHTML = '<option value="">Tous les chauffeurs</option>';
        drivers.forEach(driver => {
            const option = document.createElement('option');
            option.value = driver.id;
            option.textContent = driver.name;
            filterDriverSelect.appendChild(option);
        });
    }

    function resetForm() {
        form.reset();
        deliveryIdInput.value = '';
        formTitle.textContent = 'Ajouter une Livraison';
        form.querySelector('button[type="submit"]').textContent = 'Enregistrer';
        cancelEditButton.style.display = 'none';
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const deliveryData = {
            driverId: parseInt(formData.get('driver')),
            date: formData.get('date'),
            start: formData.get('start'),
            destination: formData.get('destination'),
            distance: parseInt(formData.get('distance')),
            revenue: parseInt(formData.get('revenue')),
            status: formData.get('status')
        };

        const deliveryId = deliveryIdInput.value;
        if (deliveryId) { // Edit
            const index = deliveries.findIndex(d => d.id == deliveryId);
            deliveries[index] = { ...deliveries[index], ...deliveryData };
        } else { // Add
            deliveryData.id = deliveries.length > 0 ? Math.max(...deliveries.map(d => d.id)) + 1 : 1;
            deliveries.push(deliveryData);
        }

        renderTable();
        resetForm();
    });

    tableBody.addEventListener('click', (e) => {
        const target = e.target;
        const row = target.closest('tr');
        if (!row) return;

        const deliveryId = row.dataset.id;

        if (target.classList.contains('delete-btn')) {
            if (confirm('Êtes-vous sûr de vouloir supprimer cette livraison ?')) {
                deliveries = deliveries.filter(d => d.id != deliveryId);
                renderTable();
                resetForm(); // In case we were editing the one we deleted
            }
        } else if (target.classList.contains('edit-btn')) {
            const delivery = deliveries.find(d => d.id == deliveryId);
            deliveryIdInput.value = delivery.id;
            form.driver.value = delivery.driverId;
            form.date.value = delivery.date;
            form.start.value = delivery.start;
            form.destination.value = delivery.destination;
            form.distance.value = delivery.distance;
            form.revenue.value = delivery.revenue;
            form.status.value = delivery.status;

            formTitle.textContent = 'Modifier la Livraison';
            form.querySelector('button[type="submit"]').textContent = 'Modifier';
            cancelEditButton.style.display = 'inline-block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    cancelEditButton.addEventListener('click', resetForm);

    [filterDriverSelect, filterDateInput, filterStatusSelect].forEach(filter => {
        filter.addEventListener('change', renderTable);
    });

    // Initial Load
    populateDriverSelects();
    renderTable();
});