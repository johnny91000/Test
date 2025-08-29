document.addEventListener('DOMContentLoaded', () => {
    // Données fictives pour le prototype
    const driversData = [
        { name: 'Maxime "Mad Max" Dubois', deliveries: [ { distance: 1250, revenue: 5500 }, { distance: 890, revenue: 4200 } ] },
        { name: 'Julie "Rocket" Lemoine', deliveries: [ { distance: 2100, revenue: 8900 }, { distance: 750, revenue: 3800 }, { distance: 1500, revenue: 6500 } ] },
        { name: 'Lucas "Ghost" Moreau', deliveries: [ { distance: 950, revenue: 4800 }, { distance: 1100, revenue: 5100 } ] },
        { name: 'Chloé "Phoenix" Martin', deliveries: [ { distance: 1800, revenue: 7200 }, { distance: 1300, revenue: 5900 } ] },
        { name: 'Alex "Nomad" Petit', deliveries: [ { distance: 2500, revenue: 9500 } ] }
    ];

    // Calculer les statistiques individuelles pour chaque chauffeur
    const driverStats = driversData.map(driver => {
        const totalDeliveries = driver.deliveries.length;
        const totalDistance = driver.deliveries.reduce((sum, d) => sum + d.distance, 0);
        const totalRevenue = driver.deliveries.reduce((sum, d) => sum + d.revenue, 0);
        return {
            name: driver.name,
            totalDeliveries,
            totalDistance,
            totalRevenue
        };
    });

    // Trier les chauffeurs par revenu total (décroissant)
    driverStats.sort((a, b) => b.totalRevenue - a.totalRevenue);

    // Calculer les statistiques globales
    const globalStats = driverStats.reduce((totals, driver) => {
        totals.deliveries += driver.totalDeliveries;
        totals.distance += driver.totalDistance;
        totals.revenue += driver.totalRevenue;
        return totals;
    }, { deliveries: 0, distance: 0, revenue: 0 });

    // Mettre à jour le HTML avec les statistiques globales
    document.getElementById('total-deliveries').textContent = globalStats.deliveries;
    document.getElementById('total-distance').textContent = globalStats.distance.toLocaleString('fr-FR');
    document.getElementById('total-revenue').textContent = globalStats.revenue.toLocaleString('fr-FR');

    // Mettre à jour le tableau des chauffeurs
    const tableBody = document.getElementById('drivers-table-body');
    tableBody.innerHTML = ''; // Vider le contenu existant

    driverStats.forEach(driver => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${driver.name}</td>
            <td>${driver.totalDeliveries}</td>
            <td>${driver.totalDistance.toLocaleString('fr-FR')} km</td>
            <td>${driver.totalRevenue.toLocaleString('fr-FR')} €</td>
        `;
        tableBody.appendChild(row);
    });

});

