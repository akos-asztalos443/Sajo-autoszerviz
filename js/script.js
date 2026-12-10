$(document).ready(function () {

    // Alap elemek lekérése betöltéskor
    const header = document.getElementById("header");
    const cards = document.getElementsByClassName("card");
    const paragraphs = document.getElementsByTagName("p");

    if (header) {
        console.log("Page loaded:", header.id, "| Cards count:", cards.length, "| Paragraphs:", paragraphs.length);
    }

    // Kártyák finom beúsztatása
    $(".card").hide().fadeIn(500);

    // Karbantartási tippek lenyitása
    $("#tipBtn").on("click", function () {
        $("#tipBox").slideToggle(300);
    });

    // 6 lépéses folyamatkövető adatai és léptetése
    const phases = [
        { percent: "16.6%", label: "1 / 6 (17%)", text: "Előzetes időpont-egyeztetés online vagy telefonon." },
        { percent: "33.3%", label: "2 / 6 (33%)", text: "Helyszíni állapotfelmérés és hibakód-kiolvasás az érkezéskor." },
        { percent: "50%",   label: "3 / 6 (50%)", text: "Pontos árajánlat és várható elkészülési idő egyeztetése." },
        { percent: "66.6%", label: "4 / 6 (67%)", text: "A jóváhagyott javítások és alkatrészcserék elvégzése." },
        { percent: "83.3%", label: "5 / 6 (83%)", text: "Próbaút és műszeres ellenőrzés a munka befejezése után." },
        { percent: "100%",  label: "6 / 6 (100%) – Kész!", text: "Átadás, számla és szerviz-igazolás kiállítása." }
    ];
    let currentIndex = 0;

    $("#processBtn").on("click", function () {
        currentIndex = (currentIndex + 1) % phases.length;
        const currentPhase = phases[currentIndex];

        $("#processBar")
            .text(currentPhase.label)
            .animate({ width: currentPhase.percent }, 450);

        $("#statusDescription")
            .fadeOut(150, function () {
                $(this).html("<strong>Aktuális fázis:</strong> " + currentPhase.text).fadeIn(200);
            });

        $("#serviceSteps li").removeClass("active-step");
        $("#serviceSteps li").eq(currentIndex).addClass("active-step");

        if (currentIndex === phases.length - 1) {
            $(this).text("Folyamat újrakezdése");
        } else {
            $(this).text("Következő fázis (" + (currentIndex + 1) + " / 6)");
        }
    });

    // Akciós szöveg kiemelése a főoldalon
    $("#promoBtn").on("click", function () {
        $("#introText")
            .html("<strong>Havi kedvezmény:</strong> Olajcsere mellé most ingyenes futómű- és akkumulátor-ellenőrzést adunk.")
            .css({
                "background-color": "#eff6ff",
                "padding": "10px",
                "border-radius": "6px"
            });
    });

    // Bekezdések kiemelése
    $("#highlightBtn").on("click", function () {
        $("main p").toggleClass("highlighted-p");
    });

    // Új vélemény beszúrása a listába
    $("#reviewBtn").on("click", function () {
        const authorName = $("#reviewName").val().trim();
        const reviewText = $("#reviewText").val().trim();

        if (authorName === "" || reviewText === "") {
            alert("Kérlek add meg a nevedet és a véleményedet is!");
            return;
        }

        const newRow = document.createElement("div");
        newRow.className = "review-row";
        newRow.innerHTML = "<strong>" + authorName + ":</strong> <span>" + reviewText + "</span>";

        $(newRow).hide();
        $("#reviewList").append(newRow);
        $(newRow).fadeIn(350);

        $("#reviewName").val("");
        $("#reviewText").val("");
    });

    // Színminta frissítése választáskor
    $("#colorPicker").on("input change", function () {
        const selectedColor = $(this).val();
        $("#colorPreview").css("background-color", selectedColor).text(selectedColor.toUpperCase());
    });

    // Hibás mező beállítása és törlése
    function setFieldError($field, errorSelector, message) {
        $(errorSelector).text(message);
        $field.addClass("field-error").css("border", "2px solid #dc2626");
    }

    function clearFieldError($field, errorSelector) {
        $(errorSelector).text("");
        $field.removeClass("field-error").css("border", "1px solid #cbd5e1");
    }

    // Űrlap ellenőrzés küldéskor
    $("#appointmentForm").on("submit", function (e) {
        e.preventDefault();
        let hasError = false;
        $("#successMessage").hide();

        const $name = $("#name");
        if ($name.val().trim().length < 3) {
            setFieldError($name, "#errorName", "A név megadása kötelező (legalább 3 karakter).");
            hasError = true;
        } else {
            clearFieldError($name, "#errorName");
        }

        const $email = $("#email");
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test($email.val().trim())) {
            setFieldError($email, "#errorEmail", "Érvényes e-mail címet adj meg (pl. nev@domain.hu).");
            hasError = true;
        } else {
            clearFieldError($email, "#errorEmail");
        }

        const $car = $("#car");
        if ($car.val().trim().length < 3) {
            setFieldError($car, "#errorCar", "Add meg az autó típusát és évjáratát.");
            hasError = true;
        } else {
            clearFieldError($car, "#errorCar");
        }

        const selectedService = $("input[name='service']:checked").val();
        if (!selectedService) {
            $("#errorService").text("Válassz egy szolgáltatást!");
            $("#serviceGroup").css({ "border": "2px solid #dc2626", "padding": "6px", "border-radius": "6px" });
            hasError = true;
        } else {
            $("#errorService").text("");
            $("#serviceGroup").css({ "border": "none", "padding": "0" });
        }

        const extrasCount = $("input[name='extras']:checked").length;
        if (extrasCount === 0) {
            $("#errorExtras").text("Jelölj be legalább egy kiegészítő kérést!");
            $("#extrasGroup").css({ "border": "2px solid #dc2626", "padding": "6px", "border-radius": "6px" });
            hasError = true;
        } else {
            $("#errorExtras").text("");
            $("#extrasGroup").css({ "border": "none", "padding": "0" });
        }

        const $date = $("#date");
        const today = new Date().toISOString().split("T")[0];
        if ($date.val() === "") {
            setFieldError($date, "#errorDate", "Válassz egy dátumot!");
            hasError = true;
        } else if ($date.val() < today) {
            setFieldError($date, "#errorDate", "A dátum nem lehet korábbi a mai napnál.");
            hasError = true;
        } else {
            clearFieldError($date, "#errorDate");
        }

        const $note = $("#note");
        if ($note.val().trim().length < 10) {
            setFieldError($note, "#errorNote", "A leírás legalább 10 karakter hosszú legyen.");
            hasError = true;
        } else {
            clearFieldError($note, "#errorNote");
        }

        const $terms = $("#terms");
        if (!$terms.is(":checked")) {
            $("#errorTerms").text("A küldéshez el kell fogadnod a tájékoztatót.");
            $terms.css("outline", "2px solid #dc2626");
            hasError = true;
        } else {
            $("#errorTerms").text("");
            $terms.css("outline", "none");
        }

        if (!hasError) {
            const color = $("#colorPicker").val();
            $("#successMessage")
                .html("Köszönjük, <strong>" + $name.val().trim() + "</strong>! Időpontigényedet rögzítettük (" + $car.val().trim() + " – " + selectedService + ", dátum: " + $date.val() + ", szín: " + color + ").")
                .fadeIn(350);
        }
    });

    // Mezők és hibák alaphelyzetbe állítása
    $("#resetBtn").on("click", function () {
        $(".error-message").text("");
        $("input[type='text'], input[type='email'], input[type='date'], textarea")
            .removeClass("field-error")
            .css("border", "1px solid #cbd5e1");
        $("#serviceGroup, #extrasGroup").css({ "border": "none", "padding": "0" });
        $("#terms").css("outline", "none");
        $("#colorPreview").css("background-color", "#2563eb").text("#2563EB");
        $("#successMessage").hide();
    });
});