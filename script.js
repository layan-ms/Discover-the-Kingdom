// Shows the last modified date in the footer (used on every page)
function showLastModified() {
    document.getElementById("modified").innerHTML = "This page was last modified on: " + document.lastModified;
}


/*------------------ Home page: greeting ------------------*/
function greetUser() {
    var userName = document.getElementById("visitor-name").value;

    if (userName == "") {
        alert("Please type your name first.");
    } else {
        document.getElementById("greeting").innerHTML = "Welcome, " + userName + "!";
    }
}


/*------------------ Home page: trip style quiz ------------------*/
// returns the value of the radio button that is checked
function getChoice(groupName) {
    var buttons = document.getElementsByName(groupName);

    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].checked) {
            return buttons[i].value;
        }
    }
    return "";
}

function findStyle() {
    var answers = [getChoice("q1"), getChoice("q2"), getChoice("q3")];
    var history = 0;
    var nature = 0;
    var beach = 0;
    var desert = 0;

    for (var i = 0; i < answers.length; i++) {
        if (answers[i] == "") {
            alert("Please answer all the questions.");
            return;
        }
        if (answers[i] == "history") {
            history++;
        } else if (answers[i] == "nature") {
            nature++;
        } else if (answers[i] == "beach") {
            beach++;
        } else {
            desert++;
        }
    }

    // find the biggest score
    var best = "history";
    var bestScore = history;
    if (nature > bestScore) {
        best = "nature";
        bestScore = nature;
    }
    if (beach > bestScore) {
        best = "beach";
        bestScore = beach;
    }
    if (desert > bestScore) {
        best = "desert";
        bestScore = desert;
    }

    var result = document.getElementById("quiz-result");
    if (best == "history") {
        result.innerHTML = "You like history! Visit the <a href='historic.html'>Historic Places</a> page.";
    } else if (best == "nature") {
        result.innerHTML = "You like nature! Visit the <a href='nature.html'>Nature</a> page.";
    } else if (best == "beach") {
        result.innerHTML = "You like the sea! Visit the <a href='beaches.html'>Beaches</a> page.";
    } else {
        result.innerHTML = "You like the desert! Visit the <a href='deserts.html'>Deserts</a> page.";
    }
}


/*------------------ Home page: random place ------------------*/
var placeNames = ["Diriyah", "AlUla", "Al-Balad in Jeddah", "Souq Al-Zal", "Jabal Soudah", "Edge of the World",
                  "Abha", "Taif", "Farasan Islands", "Jeddah Corniche", "Rawdat Khuraim", "Red Sands"];
var placePages = ["historic.html", "historic.html", "historic.html", "shopping.html", "nature.html", "nature.html",
                  "cities.html", "cities.html", "beaches.html", "beaches.html", "camping.html", "deserts.html"];

function randomPlace() {
    var n = Math.floor(Math.random() * placeNames.length);
    document.getElementById("random-result").innerHTML =
        "How about <a href='" + placePages[n] + "'>" + placeNames[n] + "</a>?";
}


/*------------------ Home page: geolocation ------------------*/
function getLocation() {
    var locationDisplay = document.getElementById("location-info");

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        locationDisplay.innerHTML = "Geolocation is not supported by this browser.";
    }
}

function showPosition(position) {
    var locationDisplay = document.getElementById("location-info");
    locationDisplay.innerHTML = "Latitude: " + position.coords.latitude +
                                "<br>Longitude: " + position.coords.longitude;
}

function showError(error) {
    var locationDisplay = document.getElementById("location-info");

    if (error.code == error.PERMISSION_DENIED) {
        locationDisplay.innerHTML = "User denied the request for Geolocation.";
    } else if (error.code == error.POSITION_UNAVAILABLE) {
        locationDisplay.innerHTML = "Location information is unavailable.";
    } else if (error.code == error.TIMEOUT) {
        locationDisplay.innerHTML = "The request to get user location timed out.";
    } else {
        locationDisplay.innerHTML = "An unknown error occurred.";
    }
}


/*------------------ Home page: feedback form ------------------*/
function checkForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var rating = document.getElementById("rating").value;
    var message = document.getElementById("form-message");

    if (name == "") {
        message.innerHTML = "Please enter your name.";
    } else if (email.indexOf("@") == -1) {
        message.innerHTML = "Please enter a valid e-mail address.";
    } else if (getChoice("trip") == "") {
        message.innerHTML = "Please choose your favourite kind of trip.";
    } else {
        message.innerHTML = "Thank you, " + name + "! You rated this website " + rating + " out of 5.";
    }

    // return false so the page does not reload
    return false;
}


/*------------------ Place pages: show / hide details ------------------*/
function toggleDetails(id, button) {
    var box = document.getElementById(id);

    if (box.style.display == "block") {
        box.style.display = "none";
        button.innerHTML = "Show details";
    } else {
        box.style.display = "block";
        button.innerHTML = "Hide details";
    }
}


/*------------------ Place pages: photo arrows < > ------------------*/
var currentPhoto = [];

// direction is 1 for the > arrow and -1 for the < arrow
function changePhoto(n, folder, total, direction) {
    if (currentPhoto[n] == undefined) {
        currentPhoto[n] = 1;
    }

    currentPhoto[n] = currentPhoto[n] + direction;
    if (currentPhoto[n] > total) {
        currentPhoto[n] = 1;
    }
    if (currentPhoto[n] < 1) {
        currentPhoto[n] = total;
    }

    document.getElementById("photo" + n).src = "images/places/" + folder + "-" + currentPhoto[n] + ".jpg";
    document.getElementById("count" + n).innerHTML = currentPhoto[n] + " / " + total;
}


/*------------------ Place pages: my trip list ------------------*/
// The list is saved in localStorage, so it is still there when the page changes.
// The place names are joined with | because some names contain commas.
var myPlaces = [];

// runs when a place page opens
function loadPlaces() {
    var saved = localStorage.getItem("myPlaces");

    if (saved != null && saved != "") {
        myPlaces = saved.split("|");
    }
    showPlaces();
}

function savePlace(placeName) {
    for (var i = 0; i < myPlaces.length; i++) {
        if (myPlaces[i] == placeName) {
            alert(placeName + " is already in your list.");
            return;
        }
    }

    myPlaces.push(placeName);
    localStorage.setItem("myPlaces", myPlaces.join("|"));
    showPlaces();
}

function showPlaces() {
    var text = "";

    for (var i = 0; i < myPlaces.length; i++) {
        text = text + "<li>" + myPlaces[i] + "</li>";
    }

    if (myPlaces.length == 0) {
        text = "<li>Nothing saved yet.</li>";
    }

    document.getElementById("trip-list").innerHTML = text;
    document.getElementById("trip-count").innerHTML = "Saved places: " + myPlaces.length;
}

function clearPlaces() {
    myPlaces = [];
    localStorage.removeItem("myPlaces");
    showPlaces();
}


/*------------------ Place pages: best season ------------------*/
function showSeason() {
    var season = document.getElementById("season").value;
    var tip = document.getElementById("season-tip");

    if (season == "winter") {
        tip.innerHTML = "Winter is the best season for most places. The weather is cool, but take a jacket for the night.";
    } else if (season == "spring") {
        tip.innerHTML = "Spring is nice and green, but it can be dusty and sometimes rainy.";
    } else if (season == "summer") {
        tip.innerHTML = "Summer is very hot in most cities. Go to the mountains (Abha, Taif) or the sea, and go out early or late.";
    } else if (season == "autumn") {
        tip.innerHTML = "Autumn is a good time because the weather slowly gets cooler.";
    } else {
        tip.innerHTML = "Please choose a season first.";
    }
}


/*------------------ Shopping and Camping pages: checklist ------------------*/
function countChecked(groupName, outputId) {
    var boxes = document.getElementsByName(groupName);
    var count = 0;

    for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) {
            count++;
        }
    }

    document.getElementById(outputId).innerHTML = "You ticked " + count + " of " + boxes.length + " items.";
}


/*------------------ Home page: category hover text ------------------*/
function showInfo(category) {
    var info = "";

    if (category == "historic") {
        info = "Historic Places: UNESCO sites, old towns and ancient tombs.";
    } else if (category == "shopping") {
        info = "Shopping: old souqs and modern malls.";
    } else if (category == "nature") {
        info = "Nature: canyons, cliffs and mountains.";
    } else if (category == "cities") {
        info = "Cool Cities: cool weather, roses and green views.";
    } else if (category == "beaches") {
        info = "Beaches: clear water, islands and coral reefs.";
    } else if (category == "camping") {
        info = "Camping: stars, quiet nights and open land.";
    } else if (category == "deserts") {
        info = "Deserts: giant dunes and red sand.";
    }

    document.getElementById("category-info").innerHTML = info;
}

function hideInfo() {
    document.getElementById("category-info").innerHTML = "Move your mouse over a category.";
}


/*------------------ Home page: changing banner photo ------------------*/
var bannerPhotos = ["historic", "nature", "beaches", "deserts", "cities", "camping", "shopping"];
var bannerNumber = 0;

// changes the photo every 4 seconds
function startBanner() {
    setInterval(changeBanner, 4000);
}

function changeBanner() {
    bannerNumber = bannerNumber + 1;
    if (bannerNumber >= bannerPhotos.length) {
        bannerNumber = 0;
    }
    document.getElementById("banner").src = "images/cat-" + bannerPhotos[bannerNumber] + ".jpg";
}
