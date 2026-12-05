# Ogges Actual Budget – Home Assistant-tillägg

Den här grenen (`ha-addon`) är ett tilläggsförråd för Home Assistant. Det
innehåller ett enda tillägg, **Actual Budget (Ogge)**, som är en kopia av
[hassio-addons/app-actual-budget](https://github.com/hassio-addons/app-actual-budget)
(MIT-licens, se `LICENSE.md`) med en skillnad: webbklienten byts ut mot den som
byggs från `master` i den här forken.

## Lägga till i Home Assistant

1. Inställningar → Tillägg → Tilläggsbutik → ⋮ → Förråd.
2. Lägg till `https://github.com/ogdawg13/actual#ha-addon`.
3. Installera **Actual Budget (Ogge)**.

## Uppdateringar

Varje push till `master` bygger en ny webbklient (GitHub Actions,
`ogge-addon.yml`), publicerar den som en release och höjer versionen här.
Home Assistant visar då att en uppdatering finns.
