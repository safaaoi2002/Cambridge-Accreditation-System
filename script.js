// alert ("hello word")
// var name=prompt("enter your name")
// console.log("this is your name : " + name )

// get current year (in footer )*****************************************************************************************************
document.getElementById("current-year").textContent =
    new Date().getFullYear();



// centers section*******************************************************************************************************************
    // array containing six sample training centers
  const trainingCenters = [
    {
        id: 1,
        name: "Al Noor Training Center",
        location: "Amman, Jordan",
        description: "Provides professional development and technical training programs.",
        accreditationStatus: "Active",
        accreditationDate: "2024-03-15"
    },
    {
        id: 2,
        name: "Future Skills Academy",
        location: "Irbid, Jordan",
        description: "Offers courses in technology, business, and professional skills.",
        accreditationStatus: "Active",
        accreditationDate: "2023-08-20"
    },
    {
        id: 3,
        name: "Excellence Training Center",
        location: "Zarqa, Jordan",
        description: "Focuses on developing practical and professional skills.",
        accreditationStatus: "Inactive",
        accreditationDate: "2022-05-10"
    },
    {
        id: 4,
        name: "Pioneer Academy",
        location: "Amman, Jordan",
        description: "Provides educational and career development programs.",
        accreditationStatus: "Active",
        accreditationDate: "2024-01-12"
    },
    {
        id: 5,
        name: "Knowledge Hub Center",
        location: "Aqaba, Jordan",
        description: "Offers specialized training and continuing education.",
        accreditationStatus: "Inactive",
        accreditationDate: "2021-11-05"
    },
    {
        id: 6,
        name: "Bright Future Institute",
        location: "Madaba, Jordan",
        description: "Provides training programs for personal and professional growth.",
        accreditationStatus: "Active",
        accreditationDate: "2023-06-18"
    }
];

function displayTrainingCenters(centers) {
    const centersContainer = document.getElementById("centers-container");

    centersContainer.innerHTML = "";

    const activeCenters = centers.filter(center =>
        center.accreditationStatus === "Active"
    );

    if (activeCenters.length === 0) {
        centersContainer.innerHTML = "<p>No accredited training centers found.</p>";
        return;
    }

    activeCenters.forEach(center => {
        const centerCard = document.createElement("div");
        centerCard.classList.add("center-card");

        centerCard.innerHTML = `
            <h3>${center.name}</h3>
            <p><strong>Location:</strong> ${center.location}</p>
            <p>${center.description}</p>
            <p><strong>Accreditation Status:</strong> ${center.accreditationStatus}</p>
            <p><strong>Accreditation Date:</strong> ${center.accreditationDate}</p>
        `;

        centersContainer.appendChild(centerCard);
    });
}

displayTrainingCenters(trainingCenters);

const centerSearch = document.getElementById("center-search");

centerSearch.addEventListener("input", function () {
    const searchValue = centerSearch.value.toLowerCase();

    const filteredCenters = trainingCenters.filter(center =>
        center.accreditationStatus === "Active" &&
        (
            center.name.toLowerCase().includes(searchValue)
        )
    );

    displayTrainingCenters(filteredCenters);
});



// trainers section **************************************************************************************************
const trainers = [
    {
        id: 1,
        name: "Ahmad Khalil",
        specialization: "Web Development",
        centerId: 1,
        accreditationStatus: "Active",
        accreditationDate: "2024-05-10"
    },
    {
        id: 2,
        name: "Sara Mohammed",
        specialization: "Graphic Design",
        centerId: 2,
        accreditationStatus: "Active",
        accreditationDate: "2023-09-15"
    },
    {
        id: 3,
        name: "Omar Hassan",
        specialization: "Digital Marketing",
        centerId: 3,
        accreditationStatus: "Active",
        accreditationDate: "2024-02-20"
    },
    {
        id: 4,
        name: "Lina Ahmad",
        specialization: "Project Management",
        centerId: 4,
        accreditationStatus: "Inactive",
        accreditationDate: "2022-11-08"
    },
    {
        id: 5,
        name: "Khaled Samir",
        specialization: "Cybersecurity",
        centerId: 5,
        accreditationStatus: "Active",
        accreditationDate: "2024-01-25"
    },
    {
        id: 6,
        name: "Maya Ibrahim",
        specialization: "Business Administration",
        centerId: 6,
        accreditationStatus: "Active",
        accreditationDate: "2023-07-12"
    },
    {
        id: 7,
        name: "Saif Badi",
        specialization: "Cybersecurity",
        centerId: 1,
        accreditationStatus: "Active",
        accreditationDate: "2025-09-10"
    }
];

function isCenterActive(centerId) {
    return trainingCenters.some(center =>
        center.id === centerId &&
        center.accreditationStatus === "Active"
    );
}


function displayTrainers(trainersList) {
    const trainersContainer = document.getElementById("trainers-container");

    trainersContainer.innerHTML = "";

    const activeTrainers = trainersList.filter(trainer =>
        trainer.accreditationStatus === "Active" &&
        isCenterActive(trainer.centerId)
    );

    if (activeTrainers.length === 0) {
        trainersContainer.innerHTML =
            "<p>No accredited trainers found.</p>";
        return;
    }

    activeTrainers.forEach(trainer => {
        const center = trainingCenters.find(center =>
            center.id === trainer.centerId
        );

        const trainerCard = document.createElement("div");
        trainerCard.classList.add("center-card");

        trainerCard.innerHTML = `
            <h3>${trainer.name}</h3>
            <p><strong>Specialization:</strong> ${trainer.specialization}</p>
            <p><strong>Training Center:</strong> ${center.name}</p>
            <p><strong>Accreditation Status:</strong> ${trainer.accreditationStatus}</p>
            <p><strong>Accreditation Date:</strong> ${trainer.accreditationDate}</p>
        `;

        trainersContainer.appendChild(trainerCard);
    });
}


const trainerSearch = document.getElementById("trainer-search");

trainerSearch.addEventListener("input", function () {
    const searchValue = trainerSearch.value.toLowerCase();

    const filteredTrainers = trainers.filter(trainer =>
        trainer.accreditationStatus === "Active" &&
        isCenterActive(trainer.centerId) &&
        trainer.name.toLowerCase().includes(searchValue)
    );

    displayTrainers(filteredTrainers);
});
displayTrainers(trainers);