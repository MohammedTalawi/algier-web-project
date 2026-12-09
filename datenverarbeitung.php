<?php
date_default_timezone_set("Europe/Berlin");

function postWert($name) {
    return trim($_POST[$name] ?? "");
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $vorname = postWert("vorname");
    $nachname = postWert("nachname");
    $email = postWert("email");
    $telefon = postWert("telefon");
    $plz = postWert("plz");
    $kontaktart = postWert("kontaktart");
    $bewertung = postWert("bewertung");
    $reisejahr = postWert("reisejahr");
    $nachricht = postWert("nachricht");

    $interessenArray = $_POST["interessen"] ?? [];

    if (!is_array($interessenArray)) {
        $interessenArray = [];
    }

    $interessen = implode(", ", $interessenArray);

    if ($interessen === "") {
        $interessen = "Keine Auswahl";
    }

    $eintrag =
        "------------------------------\n" .
        "Datum: " . date("d.m.Y H:i:s") . "\n" .
        "Vorname: " . $vorname . "\n" .
        "Nachname: " . $nachname . "\n" .
        "E-Mail: " . $email . "\n" .
        "Telefon: " . $telefon . "\n" .
        "Postleitzahl: " . $plz . "\n" .
        "Kontaktart: " . $kontaktart . "\n" .
        "Interessen: " . $interessen . "\n" .
        "Bewertung: " . $bewertung . "\n" .
        "Reisemonat: " . $reisejahr . "\n" .
        "Nachricht: " . $nachricht . "\n\n";

    file_put_contents(__DIR__ . "/anwender_angaben.txt", $eintrag, FILE_APPEND | LOCK_EX);

} else {
    header("Location: formular.html");
    exit;
}
?>

<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Daten gespeichert</title>
    <link rel="stylesheet" href="assets/styles/styles.css">
</head>
<body>

<header>
    <h1>Daten wurden gespeichert</h1>
</header>

<main>
    <p>Vielen Dank! Ihre Angaben wurden erfolgreich in einer Textdatei gespeichert.</p>

    <p>
        <a href="formular.html">Zurück zum Formular</a>
    </p>

    <p>
        <a href="index.html">Zurück zur Hauptseite</a>
    </p>
</main>

<footer>
    <p>Erstellt von Mohammed Talawi</p>
    <p>Projekt im Fach Internet-Technologie</p>
</footer>

</body>
</html>