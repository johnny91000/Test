document.addEventListener('DOMContentLoaded', () => {
    // Données fictives (devraient être remplacées par une API ou localStorage)
    let driversData = [
        { id: 1, name: 'Maxime "Mad Max" Dubois', email: 'max.dubois@roadking.fr', phone: '0601020304', deliveries: [ { distance: 1250, revenue: 5500 }, { distance: 890, revenue: 4200 } ] },
        { id: 2, name: 'Julie "Rocket" Lemoine', email: 'julie.lemoine@roadking.fr', phone: '0611223344', deliveries: [ { distance: 2100, revenue: 8900 }, { distance: 750, revenue: 3800 }, { distance: 1500, revenue: 6500 } ] },
        { id: 3, name: 'Lucas "Ghost" Moreau', email: 'lucas.moreau@roadking.fr', phone: '0655667788', deliveries: [ { distance: 950, revenue: 4800 }, { distance: 1100, revenue: 5100 } ] },
        { id: 4, name: 'Chloé "Phoenix" Martin', email: 'chloe.martin@roadking.fr', phone: '0699887766', deliveries: [ { distance: 1800, revenue: 7200 }, { distance: 1300, revenue: 5900 } ] },
        { id: 5, name: 'Alex "Nomad" Petit', email: 'alex.petit@roadking.fr', phone: '0612348765', deliveries: [ { distance: 2500, revenue: 9500 } ] }
    ];

    const tableBody = document.getElementById('drivers-table-body');
    const form = document.getElementById('add-driver-form');
    const formTitle = document.getElementById('form-title');
    const driverIdInput = document.getElementById('driver-id');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const submitButton = form.querySelector('button[type="submit"]');
    const cancelEditButton = document.getElementById('cancel-edit');


    function renderTable() {
        tableBody.innerHTML = ''; // Clear existing rows

        if (driversData.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = `<td colspan="7" style="text-align:center;">Aucun chauffeur trouvé.</td>`;
            tableBody.appendChild(row);
            return;
        }

        driversData.forEach(driver => {
            const totalDeliveries = driver.deliveries.length;
            const totalDistance = driver.deliveries.reduce((sum, d) => sum + d.distance, 0);
            const totalRevenue = driver.deliveries.reduce((sum, d) => sum + d.revenue, 0);

            const row = document.createElement('tr');
            row.dataset.id = driver.id;
            row.innerHTML = `
                <td>${driver.name}</td>
                <td>${driver.email}</td>
                <td>${driver.phone || 'N/A'}</td>
                <td>${totalDeliveries}</td>
                <td>${totalDistance.toLocaleString('fr-FR')} km</td>
                <td>${totalRevenue.toLocaleString('fr-FR')} €</td>
                <td>
                    <button class="action-btn edit-btn">Modifier</button>
                    <button class="action-btn delete-btn">Supprimer</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    function resetForm() {
        form.reset();
        driverIdInput.value = '';
        formTitle.textContent = 'Ajouter un Chauffeur';
        submitButton.textContent = 'Ajouter';
        cancelEditButton.style.display = 'none';
        nameInput.focus();
    }
    
    // Handle form submission (Add or Edit)
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const driverId = driverIdInput.value;
        const driverData = {
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput.value
        };

        if (driverId) { // Editing existing driver
            const driverIndex = driversData.findIndex(d => d.id == driverId);
            if (driverIndex > -1) {
                driversData[driverIndex] = { ...driversData[driverIndex], ...driverData };
            }
        } else { // Adding new driver
            const newId = driversData.length > 0 ? Math.max(...driversData.map(d => d.id)) + 1 : 1;
            driversData.push({
                id: newId,
                ...driverData,
                deliveries: []
            });
        }
        
        renderTable();
        resetForm();
    });

    // Handle clicks on Edit and Delete buttons
    tableBody.addEventListener('click', (e) => {
        const target = e.target;
        const row = target.closest('tr');
        if (!row) return;

        const driverId = row.dataset.id;
        
        if (target.classList.contains('delete-btn')) {
            if (confirm('Êtes-vous sûr de vouloir supprimer ce chauffeur ?')) {
                driversData = driversData.filter(driver => driver.id != driverId);
                renderTable();
                resetForm(); // In case the deleted driver was being edited
            }
        } else if (target.classList.contains('edit-btn')) {
            const driver = driversData.find(d => d.id == driverId);
            if (driver) {
                driverIdInput.value = driver.id;
                nameInput.value = driver.name;
                emailInput.value = driver.email;
                phoneInput.value = driver.phone;

                formTitle.textContent = 'Modifier le Chauffeur';
                submitButton.textContent = 'Modifier';
                cancelEditButton.style.display = 'inline-block';
                window.scrollTo({ top: 0, behavior: 'smooth' });
                nameInput.focus();
            }
        }
    });

    cancelEditButton.addEventListener('click', resetForm);

    // Initial render
    renderTable();
});