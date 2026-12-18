class User {
    constructor(level, imgURL, points, name, description, color, linkedInURL){
        this.level = level;
        this.imgURL = imgURL;
        this.points = points;
        this.name = name;
        this.description = description;
        this.color = color;
        this.linkedInURL = linkedInURL;
    }
}

const eliza = new User(
    22, "https://cdn-icons-png.flaticon.com/512/6997/6997662.png", 
    1323, "Eliza Smith", 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.", 
    "pink", "https://www.linkedin.com"
);

const zakia = new User(
    13, "https://cdn-icons-png.flaticon.com/512/6997/6997662.png", 
    1500, "Zakia Smith", 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.", 
    "blue", "https://www.linkedin.com"
);

const ali = new User(
    5, "https://cdn-icons-png.flaticon.com/512/147/147144.png", 
    500, "Ali Smith", 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.", 
    "green", "https://www.linkedin.com"
);

const john = new User(
    10, "https://cdn-icons-png.flaticon.com/512/147/147144.png", 
    800, "John Smith", 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.", 
    "orange", "https://www.linkedin.com"
);

const allUsers = [];
allUsers.push(eliza, zakia, ali, john);

// console.log(allUsers);

//append one user card to the dom (level, image, points, name, description, color, linkedinURL)

function addUserToDOM(user){
    // const cardContainer = document.getElementById("card-container");
    const $cardContainer = $("#card-container");
    // cardContainer.innerHTML += 
    $cardContainer.append(
    `
        <div class="card">
                <div class="left-info" style="background-color: ${user.color};" >
                    <p id="user-level">level ${user.level}</p>
                    <img src="${user.imgURL}" alt="${user.name} image" class="user-image">
                    <p id="user-point-${user.name}" class="user-point" data-name="${user.name}">${user.points} points</p>
  
                    <div class="flex-wrap">
                        <button class="plus-minus-button" onclick="decrementPoints('${user.name}')">-</button>
                        <button class="plus-minus-button" onclick="incrementPoints('${user.name}')">+</button>
                    </div>
                </div>
                <div class="right-info">
                    <header>
                        <h1>${user.name}</h1>
                    </header>
                    <p id="user-description">${user.description}</p>
                    <div class="linkedin-link">
                        <a href="${user.linkedInURL}" target="_blank">
                            <i class="fa fa-linkedin-square"></i>
                        </a>
                        
                    </div>

                </div>

            </div>
    `);
}

// clear container and render all users 
function renderUsersToDOM(users){
    // document.getElementById("card-container").innerHTML = "";
    $("#card-container").empty();
    for (const user of users){
        addUserToDOM(user);
    }
}

renderUsersToDOM(allUsers);

//increament function and decreament function for points
function incrementPoints(userName){
    const user = allUsers.find(u => u.name === userName);
    user.points += 1;
    $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`);
    // document.getElementById(`user-point-${user.name}`).textContent = `${user.points} points`;
}
function decrementPoints(userName){
    const user = allUsers.find(u => u.name === userName);   
    user.points -= 1;
    // document.getElementById(`user-point-${user.name}`).textContent = `${user.points} points`;
    $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`);
    // $(`#user-point-${user.name}`).text(`${user.points} points`);
    // $(`.user-point${user.name}"]`).text(`${user.points} points`);
    // $(`#user-point-${user.name}`).text(`${user.points} points`);

}

function sortUsers() {
    // const property = document.getElementById("sortBy").value;
    $property = $("#sortBy").val();
    allUsers.sort((a, b) => {
        if (a[$property] > b[$property]) return 1;
        if (a[$property] < b[$property]) return -1;
        return 0;
    });
    renderUsersToDOM(allUsers);
}