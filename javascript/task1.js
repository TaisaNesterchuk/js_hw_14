"use strict";
document.write('<h1>Задача 1</h1>');
document.write(`<h2>Описати масив об’єктів – сайтів розроблених компанією з такими властивостями</h2>`);
document.write('<h3>----- Властивості ------</h3>');
document.write('<h3>• назва компанії на час розробки (назву періодично змінюють)</h3>');
document.write('<h3>• власник компанії</h3>');
document.write('<h3>• споснсори (масив спонсорів)</h3>');
document.write('<h3>* прізвище спонсора</h3>');
document.write('<h3>* ім’я  спонсора</h3>');
document.write('<h3>* сума вкладень спонсора</h3>');
document.write('<h3>• рік випуску</h3>');
document.write('<h3>• вартість сайту</h3>');
document.write('<hr>');
if (confirm('Почати тестування?')) {
    const sites = [
        {
            companyName: "WebStudio A",
            owner: "Ivan Petrenko",
            sponsors: [
                { lastName: "Shevchenko", firstName: "Andriy", amount: 50000 },
                { lastName: "Bondar", firstName: "Olena", amount: 20000 }
            ],
            releaseYear: 2005,
            siteCost: 12000
        },
        {
            companyName: "WebStudio A",
            owner: "Ivan Petrenko",
            sponsors: [
                { lastName: "Tkachenko", firstName: "Ihor", amount: 70000 },
                { lastName: "Koval", firstName: "Tetiana", amount: 40000 }
            ],
            releaseYear: 2010,
            siteCost: 18000
        },
        {
            companyName: "ITPro",
            owner: "Ivan Petrenko",
            sponsors: [
                { lastName: "Marchenko", firstName: "Volodymyr", amount: 150000 }
            ],
            releaseYear: 2008,
            siteCost: 25000
        },
        {
            companyName: "SoftLine",
            owner: "Kateryna Sydorenko",
            sponsors: [
                { lastName: "Polishchuk", firstName: "Olha", amount: 60000 },
                { lastName: "Levchenko", firstName: "Taras", amount: 35000 }
            ],
            releaseYear: 2003,
            siteCost: 8000
        },
        {
            companyName: "SoftLine",
            owner: "Kateryna Sydorenko",
            sponsors: [
                { lastName: "Danylenko", firstName: "Nazar", amount: 120000 }
            ],
            releaseYear: 2015,
            siteCost: 30000
        },
        {
            companyName: "SoftLine",
            owner: "Mariya Klymenko",
            sponsors: [
                { lastName: "Stepanenko", firstName: "Roman", amount: 90000 },
                { lastName: "Savchenko", firstName: "Iryna", amount: 20000 }
            ],
            releaseYear: 2001,
            siteCost: 9500
        },
        {
            companyName: "GlobalSites",
            owner: "Dmytro Korol",
            sponsors: [
                { lastName: "Lysenko", firstName: "Anna", amount: 30000 },
                { lastName: "Rudenko", firstName: "Petro", amount: 50000 }
            ],
            releaseYear: 2007,
            siteCost: 11000
        },
        {
            companyName: "GlobalSites",
            owner: "Dmytro Korol",
            sponsors: [
                { lastName: "Mykhailenko", firstName: "Oksana", amount: 200000 }
            ],
            releaseYear: 2018,
            siteCost: 40000
        }
    ];
    //----------------------------------------
    const totalSiteCost = sites.reduce((total, site) => total + site.siteCost, 0);
    document.write(`<h3>1) Загальна вартість усіх сайтів: ${totalSiteCost}</h3>`);
    //----------------------------------------
    const sites2000to2009 = sites.filter(site => site.releaseYear > 2000 && site.releaseYear < 2009).length;
    document.write(`<h3>2) Кількість сайтів, що було зроблено між 2000 та 2009 рр: ${sites2000to2009}</h3>`);
    //----------------------------------------
    const sitesWithBigSponsors = sites.filter(site => site.sponsors.reduce((sum, sponsor) => sum + sponsor.amount, 0) > 100000).length;
    document.write(`<h3>3) Кількість сайтів, де сума спонсорських вкладень була більшою за 100000: ${sitesWithBigSponsors}</h3>`);
    //----------------------------------------
    const allSponsors = sites
        .reduce((acc, site) => acc.concat(site.sponsors), [])
        .map(sponsor => `${sponsor.firstName} ${sponsor.lastName}`);
    document.write(`<h3>4) Створити загальний список усіх спонсорів: ${allSponsors.join(', ')}</h3>`);
    //----------------------------------------
    const yearMaxProfit = sites.reduce((maxSite, site) => site.siteCost > maxSite.siteCost ? site : maxSite, sites[0]).releaseYear;
    document.write(`<h3>5) знайти рік, коли прибуток був найбільшим: ${yearMaxProfit}</h3>`);
    //----------------------------------------
    const sitesSort = [...sites].sort((a, b) => b.siteCost - a.siteCost);
    document.write(`<h3>6) упорядкувати список за спаданням прибутку (відповідь у консоль)</h3>`);
    console.log('6) упорядкувати список за спаданням прибутку');
    console.log(sitesSort);
    //----------------------------------------
    const under10kSites = JSON.parse(JSON.stringify(sites)).filter((site) => site.siteCost < 10000);
    const over10kSites = JSON.parse(JSON.stringify(sites)).filter((site) => site.siteCost > 10000);
    document.write(`<h3>7) Створити 2 окремих списки з копіями об’єктів до 10000 і більше 10000 (відповідь у консоль)</h3>`);
    console.log('7) об’єкти, що містять сайти з вартість до 10000');
    console.log(under10kSites);
    console.log('7) об’єкти, що містять сайти з вартість більше 10000');
    console.log(over10kSites);
}
