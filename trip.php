<?php
# This code runs on the web server, so the browser only gets the finished HTML.

// the name of the website never changes, so it is a constant
define("SITE", "Discover the Kingdom");

// use Saudi time, not the server time
date_default_timezone_set("Asia/Riyadh");

/*
 Functions used on this page:
 getGreeting() - says good morning / afternoon / evening
 getSeason()   - finds the season from the month number
 getAdvice()   - gives a tip for the season
 getDayPlan()  - gives a season-based idea for each day of the trip
*/

function getGreeting() {
    $hour = date("G");   // hour of the day, 0 to 23

    if ($hour < 12) {
        return "Good morning";
    } else if ($hour < 18) {
        return "Good afternoon";
    } else {
        return "Good evening";
    }
}

function getSeason($month) {
    switch ($month) {
        case 12:
        case 1:
        case 2:
            $season = "winter";
            break;
        case 3:
        case 4:
        case 5:
            $season = "spring";
            break;
        case 6:
        case 7:
        case 8:
            $season = "summer";
            break;
        default:
            $season = "autumn";
    }
    return $season;
}

// $showLink is 1 by default, so the link to the page is shown
function getAdvice($season, $showLink = 1) {
    if ($season == "winter") {
        $advice = "Winter is the best time for the desert and camping. Bring a jacket for the night.";
        $link = "<a href=\"deserts.html\">See the deserts</a>";
    } else if ($season == "spring") {
        $advice = "Spring is green and nice for nature trips, but it can be dusty.";
        $link = "<a href=\"nature.html\">See nature</a>";
    } else if ($season == "summer") {
        $advice = "Summer is very hot. Go to the mountains or the sea.";
        $link = "<a href=\"cities.html\">See the cool cities</a>";
    } else {
        $advice = "Autumn is a good time because the weather slowly gets cooler.";
        $link = "<a href=\"historic.html\">See the historic places</a>";
    }

    if ($showLink == 1) {
        return $advice . " " . $link;
    }
    return $advice;
}

function getDayPlan($day, $season) {
    if ($season == "winter") {
        $plan = array(
            "Desert and camping (Red Sands, Thumamah)",
            "Historic places (Diriyah, Hegra, Al-Balad)",
            "Nature (Wadi Disah, Wadi Lajab)",
            "Beach trip (Jeddah Corniche, Umluj)",
            "Shopping and local food (Souq Al-Zal, Kingdom Centre Mall)"
        );
    } else if ($season == "spring") {
        $plan = array(
            "Nature trip (Edge of the World, Wadi Disah)",
            "Spring flowers and hiking (Taif, Al-Baha)",
            "Historic places (Diriyah, Hegra, Al-Balad)",
            "Beach trip (Jeddah Corniche, Umluj)",
            "Shopping and local food (Souq Al-Zal, Kingdom Centre Mall)"
        );
    } else if ($season == "summer") {
        $plan = array(
            "Morning mountain trip (Abha, Jabal Soudah)",
            "Beach day (Umluj, Jeddah Corniche)",
            "Cool-city sightseeing (Abha, Taif)",
            "Indoor museum or shopping visit",
            "Evening waterfront walk"
        );
    } else {
        $plan = array(
            "Historic places (Diriyah, Hegra, Al-Balad)",
            "Nature trip (Wadi Disah, Edge of the World)",
            "Camping and desert activity (Red Sands, Thumamah)",
            "Beach trip (Jeddah Corniche, Umluj)",
            "Shopping and local food (Souq Al-Zal, Kingdom Centre Mall)"
        );
    }

    $index = ($day - 1) % count($plan);
    return $plan[$index];
}

// the main part of the page
$month = date("n");              // default to the current month
$days = 5;                       // default trip length

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $month = filter_input(INPUT_POST, "month", FILTER_VALIDATE_INT);
    $days = filter_input(INPUT_POST, "days", FILTER_VALIDATE_INT);

    if ($month === false || $month < 1 || $month > 12) {
        $month = date("n");
    }
    if ($days === false || $days < 1 || $days > 30) {
        $days = 5;
    }
}

$season = getSeason($month);
$monthName = date("F", mktime(0, 0, 0, $month, 1, 2026));
$bottles = $days * 3;            // 3 bottles of water for each day
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <title>Trip Planner | <?php echo SITE; ?></title>
    <meta charset="utf-8">
    <link rel="stylesheet" href="style.css">
    <script src="script.js"></script>
</head>

<body class="teal" onload="showLastModified()">

    <header>
        <h1><?php echo SITE; ?></h1>
        <p>Plan your trip</p>
    </header>

    <nav>
        <a href="index.html">Home</a>
        <a href="historic.html">Historic Places</a>
        <a href="shopping.html">Shopping</a>
        <a href="nature.html">Nature</a>
        <a href="cities.html">Cool Cities</a>
        <a href="beaches.html">Beaches</a>
        <a href="camping.html">Camping</a>
        <a href="deserts.html">Deserts</a>
        <a href="trip.php">Trip Planner</a>
    </nav>

    <main>
        <h2>Trip Planner</h2>
        <p>This page is made with PHP. The server builds it every time you open it, so the text below changes with the date and time.</p>

        <h2>Today</h2>
        <?php
        echo "<p>" . getGreeting() . "! Today is " . date("l, j F Y") . ".</p>";
        echo "<p>It is $season in Saudi Arabia right now.</p>";
        ?>

        <h2>Choose Your Trip</h2>
        <form method="post" action="trip.php">
            <fieldset>
                <legend>Trip details</legend>

                <label for="month">Month:</label>
                <select name="month" id="month">
                    <?php
                    for ($m = 1; $m <= 12; $m++) {
                        $name = date("F", mktime(0, 0, 0, $m, 1, 2026));
                        $selected = ($m == $month) ? " selected" : "";
                        echo "<option value=\"$m\"$selected>$name</option>\n";
                    }
                    ?>
                </select>

                <label for="days">Trip length:</label>
                <select name="days" id="days">
                    <?php
                    for ($d = 1; $d <= 30; $d++) {
                        $selected = ($d == $days) ? " selected" : "";
                        echo "<option value=\"$d\"$selected>$d " . ($d == 1 ? "day" : "days") . "</option>\n";
                    }
                    ?>
                </select>

                <input type="submit" value="Create Trip Plan">
            </fieldset>
        </form>

        <h2>Your <?php echo $days; ?>-Day Trip for <?php echo $monthName; ?></h2>
        <p><strong>Season:</strong> <?php echo $season; ?>.</p>
        <p><strong>Tip:</strong> <?php echo getAdvice($season, 1); ?></p>
        <ol>
        <?php
        for ($i = 1; $i <= $days; $i++) {
            echo "<li>" . getDayPlan($i, $season) . "</li>\n";
        }
        ?>
        </ol>

        <h2>Water Needed</h2>
        <?php
        echo "<p>For $days days, drink about $bottles bottles of water (3 for each day).</p>";
        ?>


        <h2>Our Team</h2>
        <ul>
            <li>Safaa Ahmed Sobh &#124; 446000075 &mdash; Team Lead, Main Page, Historic, Camping areas,  &amp; Nature</li>
            <li>Sama Abdulfattah Alamer  &#124; 446000690 &mdash; Main Page, &amp; Shopping</li>
            <li>Layan Mohammed Aljehani &#124; 446012612 &mdash; Main Page, &amp; Cool Cities</li>
            <li>Layan Mohammed Alshahrani &#124; 446006741 &mdash; Main Page, Beach Cities, &amp; Deserts</li>
        </ul>
    </main>

    <footer>
        Copyright &copy; 2026 <?php echo SITE; ?> - Course Project
        <div id="modified"></div>
    </footer>

</body>

</html>