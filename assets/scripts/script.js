(function init(){
    "use strict";

    console.log("script.js wurde geladen.");

    // Zugriff auf Attribute des html-Elements
    const htmlElement = document.querySelector("html");

    if(htmlElement){
        console.log("html-Element:", htmlElement);
        console.log("Sprache der Seite:", htmlElement.getAttribute("lang"));
    }

    // Zugriff mit getElementsByTagName()
    const metaElemente = document.getElementsByTagName("meta");

    console.log("Anzahl der meta-Elemente:", metaElemente.length);

    for(let i = 0; i < metaElemente.length; i++){
        console.log("meta-Element " + i + ":", metaElemente[i]);
        console.log("name:", metaElemente[i].getAttribute("name"));
        console.log("content:", metaElemente[i].getAttribute("content"));
    }

    // Zugriff mit querySelector()
    const titel = document.querySelector("h1");

    if(titel){
        console.log("Hauptüberschrift:", titel);
        console.log("Text der Hauptüberschrift:", titel.textContent);

        titel.addEventListener("click", function(){
            console.log("Die Hauptüberschrift wurde angeklickt.");
            console.log("Text:", titel.textContent);

            titel.classList.toggle("titel-aktiv");
        });
    }

    // Zugriff mit getElementsByClassName()
    const hauptUeberschrift = document.getElementsByClassName("head-line");

    console.log("Anzahl der Elemente mit der Klasse head-line:", hauptUeberschrift.length);

    if(hauptUeberschrift.length > 0){
        console.log("Erstes Element mit head-line:", hauptUeberschrift[0]);
        console.log("Klassenname:", hauptUeberschrift[0].className);
    }

    // Zugriff mit getElementById()
    const infoBereich = document.getElementById("info");

    if(infoBereich){
        console.log("Element mit der ID info:", infoBereich);
        console.log("Textinhalt:", infoBereich.textContent);
    }

    // Zugriff mit getElementsByTagName()
    const alleAbsaetze = document.getElementsByTagName("p");

    console.log("Anzahl aller p-Elemente:", alleAbsaetze.length);

    for(let i = 0; i < alleAbsaetze.length; i++){
        console.log("Absatz " + i + ":", alleAbsaetze[i].textContent);

        alleAbsaetze[i].addEventListener("mouseover", function(){
            alleAbsaetze[i].classList.add("absatz-aktiv");
        });

        alleAbsaetze[i].addEventListener("mouseout", function(){
            alleAbsaetze[i].classList.remove("absatz-aktiv");
        });
    }

    // Zugriff mit querySelectorAll()
    const alleLinks = document.querySelectorAll("nav a, main a");

    console.log("Anzahl aller Links:", alleLinks.length);

    alleLinks.forEach(function(link){
        console.log("Link:", link);
        console.log("Linktext:", link.textContent);
        console.log("href:", link.getAttribute("href"));

        link.addEventListener("click", function(){
            console.log("Ein Link wurde angeklickt.");
            console.log("Text:", link.textContent);
            console.log("Ziel:", link.getAttribute("href"));
        });
    });

    // Alle article-Elemente auslesen
    const alleArtikel = document.querySelectorAll("article");

    console.log("Anzahl aller article-Elemente:", alleArtikel.length);

    alleArtikel.forEach(function(artikel){
        console.log("Artikel:", artikel);
        console.log("Artikel-ID:", artikel.getAttribute("id"));
    });

    const bildDaten = [
        {
            src: "assets/images/algier1.jpg",
            alt: "Algier Stadtansicht",
            text: "Die Stadtansicht zeigt Algier an der Mittelmeerküste."
        },
        {
            src: "assets/images/algier2.jpg",
            alt: "Große Moschee in Algier",
            text: "Die Große Moschee von Algier ist ein wichtiges religiöses und kulturelles Bauwerk."
        },
        {
            src: "assets/images/algier3.jpg",
            alt: "Kasbah von Algier",
            text: "Die Kasbah von Algier ist ein historisches Stadtviertel von Algier."
        },
        {
            src: "assets/images/algier4.jpg",
            alt: "Maqam Echahid Denkmal in Algier",
            text: "Maqam Echahid erinnert an den algerischen Unabhängigkeitskampf."
        },
        {
            src: "assets/images/algier5.jpg",
            alt: "Notre-Dame d’Afrique in Algier",
            text: "Notre-Dame d’Afrique liegt oberhalb der Stadt und bietet einen Blick über das Meer."
        }
    ];

    function fuegeBildTextEin(figure, text){
        const alteTexte = document.querySelectorAll(".bild-text");

        alteTexte.forEach(function(alterText){
            alterText.remove();
        });

        const neuerAbsatz = document.createElement("p");
        const textKnoten = document.createTextNode(text);

        neuerAbsatz.appendChild(textKnoten);
        neuerAbsatz.classList.add("bild-text");

        figure.appendChild(neuerAbsatz);
    }

    // Bilder und Attribute auslesen
    const alleBilder = document.querySelectorAll("img");

    console.log("Anzahl aller Bilder:", alleBilder.length);

    alleBilder.forEach(function(bild){
        console.log("Bild:", bild);
        console.log("src:", bild.getAttribute("src"));
        console.log("alt:", bild.getAttribute("alt"));

        bild.addEventListener("mouseover", function(){
            console.log("Die Maus ist über einem Bild.");
            console.log("Bild alt:", bild.getAttribute("alt"));

            bild.classList.add("bild-aktiv");
        });

        bild.addEventListener("mouseout", function(){
            console.log("Die Maus hat das Bild verlassen.");
            console.log("Bild alt:", bild.getAttribute("alt"));

            bild.classList.remove("bild-aktiv");
        });

        bild.addEventListener("click", function(){
            console.log("Ein Bild wurde angeklickt.");
            console.log("Bildquelle:", bild.getAttribute("src"));
            console.log("Alternativtext:", bild.getAttribute("alt"));

            const aktuelleQuelle = bild.getAttribute("src");

            let aktuellerIndex = bildDaten.findIndex(function(eintrag){
                return eintrag.src === aktuelleQuelle;
            });

            if(aktuellerIndex === -1){
                aktuellerIndex = 0;
            }

            const neuerIndex = (aktuellerIndex + 1) % bildDaten.length;
            const neuesBild = bildDaten[neuerIndex];

            bild.setAttribute("src", neuesBild.src);
            bild.setAttribute("alt", neuesBild.alt);

            const beschriftung = bild.parentElement.querySelector("figcaption");

            if(beschriftung){
                beschriftung.textContent = neuesBild.alt;
            }

            bild.parentElement.classList.add("bild-gewechselt");

            fuegeBildTextEin(bild.parentElement, neuesBild.text);
        });
    });

    // Tabelle auslesen
    const tabelle = document.querySelector("table");

    if(tabelle){
        console.log("Tabelle:", tabelle);

        tabelle.addEventListener("click", function(){
            console.log("Die Tabelle wurde angeklickt.");
            console.log("Textinhalt der Tabelle:", tabelle.textContent);

            tabelle.classList.toggle("tabelle-aktiv");
        });
    }

    const tabellenZeilen = document.querySelectorAll("tbody tr");

    console.log("Anzahl der Tabellenzeilen:", tabellenZeilen.length);

    tabellenZeilen.forEach(function(zeile){
        console.log("Tabellenzeile:", zeile.textContent);
    });

    // Footer auslesen
    const footer = document.querySelector("footer");

    if(footer){
        console.log("Footer:", footer);
        console.log("Footer-Text:", footer.textContent);

        footer.addEventListener("dblclick", function(){
            console.log("Der Footer wurde doppelt angeklickt.");
            console.log("Footer-Text:", footer.textContent);

            footer.classList.toggle("footer-aktiv");
        });
    }

    // Formular auslesen
    const formular = document.querySelector("form");

    if(formular){
        console.log("Formular:", formular);
        console.log("action:", formular.getAttribute("action"));
        console.log("method:", formular.getAttribute("method"));
        console.log("aria-label:", formular.getAttribute("aria-label"));

       formular.addEventListener("submit", function(event){

    loescheMeldungen(formular);
    formular.classList.add("formular-geprueft");

    if(!formular.checkValidity()){
        event.preventDefault();

        console.log("Das Formular enthält Fehler.");
        pruefeFelder(formular);
    }
      });

        formular.addEventListener("reset", function(){
            loescheMeldungen(formular);
            formular.classList.remove("formular-geprueft");

            console.log("Das Formular wurde zurückgesetzt.");
        });
    }

    // Input-Elemente auslesen
    const alleInputs = document.getElementsByTagName("input");

    console.log("Anzahl aller input-Elemente:", alleInputs.length);

    for(let i = 0; i < alleInputs.length; i++){
        console.log("Input " + i + ":", alleInputs[i]);
        console.log("id:", alleInputs[i].getAttribute("id"));
        console.log("type:", alleInputs[i].getAttribute("type"));
        console.log("name:", alleInputs[i].getAttribute("name"));
        console.log("required:", alleInputs[i].getAttribute("required"));
        console.log("maxlength:", alleInputs[i].getAttribute("maxlength"));
        console.log("pattern:", alleInputs[i].getAttribute("pattern"));
        console.log("placeholder:", alleInputs[i].getAttribute("placeholder"));
    }

    // Pflichtfelder auslesen
    const pflichtfelder = document.querySelectorAll("[required]");

    console.log("Anzahl der Pflichtfelder:", pflichtfelder.length);

    pflichtfelder.forEach(function(feld){
        console.log("Pflichtfeld:", feld);
        console.log("ID:", feld.getAttribute("id"));
        console.log("Name:", feld.getAttribute("name"));

        feld.addEventListener("focus", function(){
            console.log("Pflichtfeld wurde ausgewählt:", feld.getAttribute("id"));

            feld.classList.add("feld-aktiv");
        });

        feld.addEventListener("blur", function(){
            console.log("Pflichtfeld wurde verlassen:", feld.getAttribute("id"));

            feld.classList.remove("feld-aktiv");
        });
    });

    // Textarea auslesen
    const nachricht = document.getElementById("nachricht");

    if(nachricht){
        console.log("Textarea:", nachricht);
        console.log("Name:", nachricht.getAttribute("name"));
        console.log("Placeholder:", nachricht.getAttribute("placeholder"));
        console.log("aria-describedby:", nachricht.getAttribute("aria-describedby"));

        nachricht.classList.add("textfeld");

        nachricht.addEventListener("input", function(){
            console.log("Nachricht:", nachricht.value);
            console.log("Länge der Nachricht:", nachricht.value.length);
        });
    }

    // Select-Feld auslesen
    const bewertung = document.getElementById("bewertung");

    if(bewertung){
        console.log("Select-Feld:", bewertung);
        console.log("Name:", bewertung.getAttribute("name"));
        console.log("Aktueller Wert:", bewertung.value);

        bewertung.addEventListener("change", function(){
            console.log("Die Bewertung wurde geändert.");
            console.log("Neue Bewertung:", bewertung.value);
        });
    }

    // Radio Buttons auslesen
    const kontaktarten = document.querySelectorAll("input[name='kontaktart']");

    kontaktarten.forEach(function(kontakt){
        console.log("Kontaktart:", kontakt);
        console.log("Wert:", kontakt.value);
        console.log("checked:", kontakt.checked);

        kontakt.addEventListener("change", function(){
            console.log("Die Kontaktart wurde geändert.");
            console.log("Gewählte Kontaktart:", kontakt.value);
        });
    });

    // Checkboxen auslesen
    const interessen = document.querySelectorAll("input[name='interessen[]']");

    interessen.forEach(function(checkbox){
        console.log("Interesse:", checkbox);
        console.log("Wert:", checkbox.value);
        console.log("checked:", checkbox.checked);

        checkbox.addEventListener("change", function(){
            if(checkbox.checked){
                console.log("Interesse ausgewählt:", checkbox.value);
            }else{
                console.log("Interesse entfernt:", checkbox.value);
            }
        });
    });

    // Month-Feld auslesen
    const reisejahr = document.getElementById("reisejahr");

    if(reisejahr){
        console.log("Reisejahr-Feld:", reisejahr);
        console.log("Name:", reisejahr.getAttribute("name"));
        console.log("Type:", reisejahr.getAttribute("type"));

        reisejahr.addEventListener("change", function(){
            console.log("Der Reisemonat wurde geändert.");
            console.log("Gewählter Reisemonat:", reisejahr.value);
        });
    }

    // Tastatur-Event
    document.addEventListener("keydown", function(event){
        console.log("Eine Taste wurde gedrückt:", event.key);

        if(event.key === "h" || event.key === "H"){
            console.log("Der Anwender hat die Taste H gedrückt.");
        }
    });

    function getValue(id){
        const element = document.getElementById(id);

        if(element){
            return element.value;
        }

        return "";
    }

    function getCheckedRadio(name){
        const radio = document.querySelector("input[name='" + name + "']:checked");

        if(radio){
            return radio.value;
        }

        return "";
    }

    function getCheckedCheckboxes(name){
        const checkboxen = document.querySelectorAll("input[name='" + name + "']:checked");
        const werte = [];

        checkboxen.forEach(function(checkbox){
            werte.push(checkbox.value);
        });

        return werte;
    }

    function liesFormularAus(formular){
        const formdata = new FormData(formular);
        const daten = {};

        formdata.forEach(function(value, key){
            if(key.endsWith("[]")){
                const neuerKey = key.slice(0, -2);

                if(!daten[neuerKey]){
                    daten[neuerKey] = [];
                }

                daten[neuerKey].push(value);
            }else{
                daten[key] = value;
            }
        });

        const jsonDaten = JSON.stringify(daten);

        console.log("FormData-Objekt:", formdata);
        console.log("Formular-Daten als Objekt:", daten);
        console.log("Formular-Daten als JSON:", jsonDaten);

        return jsonDaten;
    }

    function sendeFormularDaten(formular, jsonDaten){
        let request = new XMLHttpRequest();

        request.onreadystatechange = function(){
            if(this.readyState === 4){
                console.log("AJAX-Anfrage wurde ausgeführt.");
                console.log("Status:", this.status);
                console.log("Antwort vom Server:", this.responseText);

                if(this.status >= 200 && this.status < 300){
                    console.log("Die Daten wurden erfolgreich per AJAX gesendet.");

                    formular.reset();
                    formular.classList.remove("formular-geprueft");
                }else{
                    console.log("Die AJAX-Anfrage wurde gesendet, aber serverseitig noch nicht verarbeitet.");
                    console.log("Die Verarbeitung mit PHP folgt in einer späteren Aufgabe.");
                }
            }
        };

        request.open("POST", formular.getAttribute("action"), true);
        request.setRequestHeader("Content-Type", "application/json");
        request.send(jsonDaten);
    }

    function pruefeFelder(formular){
        const felder = Array.from(formular.elements);
        const radioGruppen = [];

        felder.forEach(function(feld){
            if(feld.type === "submit" || feld.type === "reset"){
                return;
            }

            if(feld.type === "radio"){
                if(radioGruppen.includes(feld.name)){
                    return;
                }

                radioGruppen.push(feld.name);
            }

            if(!feld.checkValidity()){
                const bereich = feld.closest("div, fieldset") || formular;
                const feldname = ermittleFeldname(feld);
                const fehlertext = ermittleFehlertext(feld);

                zeigeMeldung(
                    bereich,
                    feldname + ": " + fehlertext,
                    "invalid"
                );
            }
        });
    }

    function ermittleFeldname(feld){
        if(feld.type === "radio"){
            const fieldset = feld.closest("fieldset");

            if(fieldset){
                const legend = fieldset.querySelector("legend");

                if(legend){
                    return legend.textContent;
                }
            }
        }

        const label = document.querySelector("label[for='" + feld.id + "']");

        if(label){
            return label.textContent.replace(":", "");
        }

        return feld.name;
    }

    function ermittleFehlertext(feld){
        if(feld.validity.valueMissing){
            return "bitte ausfüllen oder eine Auswahl treffen.";
        }

        if(feld.validity.typeMismatch){
            return "bitte eine gültige E-Mail-Adresse eingeben.";
        }

        if(feld.validity.tooShort){
            return "bitte mindestens " + feld.getAttribute("minlength") + " Zeichen eingeben.";
        }

        if(feld.validity.tooLong){
            return "bitte höchstens " + feld.getAttribute("maxlength") + " Zeichen eingeben.";
        }

        if(feld.validity.patternMismatch){
            if(feld.id === "vorname" || feld.id === "nachname"){
                return "bitte nur Buchstaben, Leerzeichen oder Bindestriche eingeben.";
            }

            if(feld.id === "telefon"){
                return "bitte nur Zahlen, Leerzeichen oder ein Pluszeichen eingeben.";
            }

            if(feld.id === "plz"){
                return "bitte genau fünf Ziffern eingeben.";
            }

            return "bitte das richtige Format verwenden.";
        }

        return "bitte Eingabe prüfen.";
    }

    function zeigeMeldung(bereich, text, klasse){
        const meldung = document.createElement("p");

        meldung.textContent = text;
        meldung.classList.add(klasse);

        bereich.appendChild(meldung);
    }

    function loescheMeldungen(formular){
        const meldungen = formular.querySelectorAll(".invalid, .success");

        meldungen.forEach(function(meldung){
            meldung.remove();
        });
    }

})();