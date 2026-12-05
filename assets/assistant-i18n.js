import { translateSpanish } from './assistant-i18n-es.js?v=ef6561064339';

const LOCALE_TAGS = Object.freeze({ de: 'de-DE', en: 'en-GB', fr: 'fr-FR', es: 'es-ES' });
const SELECTOR_LABELS = { de: 'Sprachauswahl', en: 'Language selection', fr: 'Choix de la langue', es: 'Selector de idioma' };
const LOCALE_KEY = 'connect-assistant-locale';

function selectedLocale() {
  const requested = new URLSearchParams(globalThis.location?.search || '').get('lang');
  if (Object.hasOwn(LOCALE_TAGS, requested)) {
    try { globalThis.sessionStorage?.setItem(LOCALE_KEY, requested); } catch { /* storage may be unavailable */ }
    return requested;
  }
  try {
    const stored = globalThis.sessionStorage?.getItem(LOCALE_KEY);
    if (Object.hasOwn(LOCALE_TAGS, stored)) return stored;
  } catch { /* storage may be unavailable */ }
  return 'de';
}

export const locale = selectedLocale();
export const localeTag = LOCALE_TAGS[locale];
globalThis.__connectLocale = locale;
globalThis.__connectLocaleTag = localeTag;

// German remains the stable fallback. These catalogs contain presentation text only;
// formulas, thresholds, rule identifiers and evaluation logic stay language-neutral.
export const ASSISTANT_TRANSLATIONS = [
  ['Schweißnaht mit Qualität', 'Weld quality assessment', 'Évaluation de la qualité des soudures'],
  ['Stumpfnahtbewertung', 'Butt weld assessment', 'Évaluation des soudures bout à bout'],
  ['Kehlnahtbewertung', 'Fillet weld assessment', 'Évaluation des soudures d’angle'],
  ['Erkennen. Messen. Bewerten.', 'Identify. Measure. Assess.', 'Identifier. Mesurer. Évaluer.'],
  ['Bewertung nach DIN EN ISO 5817:2023', 'Assessment to DIN EN ISO 5817:2023', 'Évaluation selon DIN EN ISO 5817:2023'],
  ['Vergleich mit Ausgabe 2014', 'Comparison with the 2014 edition', 'Comparaison avec l’édition 2014'],
  ['Bewertungen und Berichte sind noch nicht zur produktiven Verwendung freigegeben.', 'Assessments and reports have not yet been approved for production use.', 'Les évaluations et les rapports ne sont pas encore approuvés pour une utilisation en production.'],
  ['Sprungnavigation', 'Section navigation', 'Navigation par sections'],
  ['Prüfdaten', 'Inspection data', 'Données de contrôle'],
  ['Messdaten', 'Measurement data', 'Données de mesure'],
  ['Prüfkriterien', 'Inspection criteria', 'Critères de contrôle'],
  ['Ergebnis', 'Result', 'Résultat'],
  ['Nahtart', 'Weld type', 'Type de soudure'],
  ['Kehlnaht', 'Fillet weld', 'Soudure d’angle'],
  ['Stumpfnaht', 'Butt weld', 'Soudure bout à bout'],
  ['Geometrie mit a, aA, z1, z2 und m', 'Geometry using a, aA, z1, z2 and m', 'Géométrie avec a, aA, z1, z2 et m'],
  ['I-Stoß mit Kantenversatz, Deck- und Wurzelüberhöhung', 'Square butt joint with misalignment, face and root reinforcement', 'Joint bout à bout en I avec désalignement, surépaisseur endroit et envers'],
  ['Prüfort', 'Inspection location', 'Lieu du contrôle'],
  ['Werkstatt / Baustelle', 'Workshop / site', 'Atelier / chantier'],
  ['Berichtsnummer', 'Report number', 'Numéro du rapport'],
  ['Prüfer', 'Inspector', 'Contrôleur'],
  ['Prüfdatum', 'Inspection date', 'Date du contrôle'],
  ['Bauteil', 'Component', 'Élément'],
  ['Bauteildicke t1', 'Parent material thickness t1', 'Épaisseur du matériau de base t1'],
  ['Bauteildicke t2', 'Parent material thickness t2', 'Épaisseur du matériau de base t2'],
  ['Nahtdicke s', 'Weld thickness s', 'Épaisseur de soudure s'],
  ['Ausführung für Kantenversatz', 'Misalignment configuration', 'Configuration du désalignement'],
  ['5071 – Blech / Längsschweißung', '5071 – Plate / longitudinal weld', '5071 – Tôle / soudure longitudinale'],
  ['5072 – Rohr/Hohlprofil / Umfangsschweißung', '5072 – Pipe/hollow section / circumferential weld', '5072 – Tube/profilé creux / soudure circonférentielle'],
  ['Eingeschlossener Bauteilwinkel γ', 'Included angle γ', 'Angle inclus γ'],
  ['Nenn-Kehlnahtdicke a', 'Nominal throat thickness a', 'Épaisseur nominale de gorge a'],
  ['SOLL-Bewertungsgruppe', 'REQUIRED quality level', 'Niveau de qualité EXIGÉ'],
  ['Zugänglichkeit', 'Accessibility', 'Accessibilité'],
  ['Deckseite zugänglich', 'Face side accessible', 'Côté endroit accessible'],
  ['Wurzelseite zugänglich', 'Root side accessible', 'Côté envers accessible'],
  ['+ Qualifikation ergänzen', '+ Add qualification', '+ Ajouter la qualification'],
  ['− Qualifikation schließen', '− Close qualification', '− Fermer la qualification'],
  ['+ Weitere Prüfdaten', '+ Additional inspection data', '+ Données de contrôle supplémentaires'],
  ['− Weitere Prüfdaten schließen', '− Close additional inspection data', '− Fermer les données supplémentaires'],
  ['+ Prüfbedingungen und Prüfmittel', '+ Inspection conditions and equipment', '+ Conditions et moyens de contrôle'],
  ['− Prüfbedingungen und Prüfmittel schließen', '− Close inspection conditions and equipment', '− Fermer les conditions et moyens de contrôle'],
  ['+ Befunddetails', '+ Finding details', '+ Détails du constat'],
  ['− Befunddetails schließen', '− Close finding details', '− Fermer les détails du constat'],
  ['Qualifikation des Prüfers', 'Inspector qualification', 'Qualification du contrôleur'],
  ['Qualifikationsstufe', 'Qualification level', 'Niveau de qualification'],
  ['Qualifikationssektor', 'Qualification sector', 'Secteur de qualification'],
  ['Zertifikatsnummer', 'Certificate number', 'Numéro du certificat'],
  ['Gültig bis', 'Valid until', 'Valable jusqu’au'],
  ['Weitere Prüfdaten', 'Additional inspection data', 'Données de contrôle supplémentaires'],
  ['Auftrag und Bauteil', 'Order and component', 'Commande et élément'],
  ['Hersteller des Schweißteils', 'Manufacturer of welded component', 'Fabricant de l’élément soudé'],
  ['Prüfstelle / Prüforganisation', 'Inspection body / organisation', 'Organisme / service de contrôle'],
  ['Kunde / Auftraggeber', 'Customer / client', 'Client / donneur d’ordre'],
  ['Auftrag / Projekt', 'Order / project', 'Commande / projet'],
  ['Bauteilnummer', 'Component number', 'Numéro de l’élément'],
  ['Schweißnahtnummer', 'Weld number', 'Numéro de la soudure'],
  ['Prüfposition / Messstelle', 'Inspection position / measurement point', 'Position de contrôle / point de mesure'],
  ['Zeichnungsnummer', 'Drawing number', 'Numéro du plan'],
  ['Zeichnungsrevision', 'Drawing revision', 'Indice du plan'],
  ['Fertigungsangaben', 'Fabrication data', 'Données de fabrication'],
  ['Werkstoff Bauteil 1', 'Material of component 1', 'Matériau de l’élément 1'],
  ['Werkstoff Bauteil 2', 'Material of component 2', 'Matériau de l’élément 2'],
  ['Schweißprozess nach DIN EN ISO 4063', 'Welding process to DIN EN ISO 4063', 'Procédé de soudage selon DIN EN ISO 4063'],
  ['Prüfstadium', 'Inspection stage', 'Stade du contrôle'],
  ['Bitte wählen', 'Please select', 'Veuillez sélectionner'],
  ['fertiggestellt', 'completed', 'terminé'],
  ['nach Reparatur', 'after repair', 'après réparation'],
  ['nach Wärmebehandlung', 'after heat treatment', 'après traitement thermique'],
  ['sonstiges', 'other', 'autre'],
  ['Oberflächenzustand', 'Surface condition', 'État de surface'],
  ['Dokumentangaben', 'Document data', 'Données documentaires'],
  ['Berichtsrevision', 'Report revision', 'Indice du rapport'],
  ['Berichtsdatum', 'Report date', 'Date du rapport'],
  ['Prüfbedingungen und Prüfmittel', 'Inspection conditions and equipment', 'Conditions et moyens de contrôle'],
  ['Prüfumfang und Bedingungen', 'Inspection scope and conditions', 'Étendue et conditions du contrôle'],
  ['Geprüfte Nahtlänge', 'Inspected weld length', 'Longueur de soudure contrôlée'],
  ['Prüfumfang', 'Inspection extent', 'Étendue du contrôle'],
  ['Tatsächlich geprüfte Seite', 'Side actually inspected', 'Côté effectivement contrôlé'],
  ['Deckseite', 'Face side', 'Côté endroit'],
  ['Wurzelseite', 'Root side', 'Côté envers'],
  ['Deck- und Wurzelseite', 'Face and root sides', 'Côtés endroit et envers'],
  ['Art der Sichtprüfung', 'Type of visual testing', 'Type de contrôle visuel'],
  ['direkt', 'direct', 'direct'],
  ['indirekt', 'indirect', 'indirect'],
  ['Beleuchtungsstärke', 'Illuminance', 'Éclairement'],
  ['Betrachtungsabstand', 'Viewing distance', 'Distance d’observation'],
  ['Betrachtungswinkel', 'Viewing angle', 'Angle d’observation'],
  ['Prüfmittel', 'Inspection equipment', 'Moyen de contrôle'],
  ['Verwendetes Prüfmittel', 'Inspection equipment used', 'Moyen de contrôle utilisé'],
  ['Prüfmittel – Hersteller / Typ', 'Inspection equipment – manufacturer / type', 'Moyen de contrôle – fabricant / type'],
  ['Prüfmittel – Geräte- / Seriennummer', 'Inspection equipment – device / serial number', 'Moyen de contrôle – numéro d’appareil / de série'],
  ['Prüfmittel – Kalibrier- / Prüfdatum', 'Inspection equipment – calibration / check date', 'Moyen de contrôle – date d’étalonnage / de vérification'],
  ['Luxmeter – Hersteller / Typ', 'Lux meter – manufacturer / type', 'Luxmètre – fabricant / type'],
  ['Luxmeter – Geräte- / Seriennummer', 'Lux meter – device / serial number', 'Luxmètre – numéro d’appareil / de série'],
  ['Befunddetails zur aktuellen Prüfposition', 'Finding details for the current inspection position', 'Détails du constat pour la position de contrôle actuelle'],
  ['Genaue Lage / Längskoordinate', 'Exact location / longitudinal coordinate', 'Emplacement exact / coordonnée longitudinale'],
  ['Bezugskante / Nullpunkt', 'Reference edge / zero point', 'Arête de référence / point zéro'],
  ['Befundbeschreibung', 'Finding description', 'Description du constat'],
  ['Foto-, Skizzen- oder Anlagenreferenz', 'Photo, sketch or attachment reference', 'Référence de photo, croquis ou annexe'],
  ['Normvergleich', 'Standard comparison', 'Comparaison des normes'],
  ['Ausgabe 2014 zusätzlich auswerten', 'Also assess the 2014 edition', 'Évaluer également l’édition 2014'],
  ['Die Ausgabe 2023 bleibt maßgebend. Bei einem abweichenden Ergebnis wird der Vergleich 2014 unmittelbar am Kriterium hervorgehoben.', 'The 2023 edition remains governing. A differing 2014 result is highlighted directly at the criterion.', 'L’édition 2023 reste applicable. Tout résultat différent selon l’édition 2014 est signalé directement au critère.'],
  ['Bewertung noch nicht vollständig', 'Assessment not yet complete', 'Évaluation pas encore complète'],
  ['Die Bewertung aktualisiert sich automatisch nach jeder Eingabe.', 'The assessment updates automatically after every entry.', 'L’évaluation est mise à jour automatiquement après chaque saisie.'],
  ['Bemerkungen', 'Comments', 'Remarques'],
  ['Optionaler Hinweis für den Bericht', 'Optional note for the report', 'Remarque facultative pour le rapport'],
  ['pdf-Bericht', 'PDF report', 'Rapport PDF'],
  ['Regelbibliothek wird geladen...', 'Rule library is loading...', 'Chargement de la bibliothèque de règles...'],
  ['JavaScript ist für die lokale Bewertung erforderlich.', 'JavaScript is required for the local assessment.', 'JavaScript est requis pour l’évaluation locale.'],

  ['Sichtbare Unregelmäßigkeiten', 'Visible imperfections', 'Défauts visibles'],
  ['Poren und Hohlräume an der Oberfläche', 'Surface pores and cavities', 'Pores et cavités débouchant en surface'],
  ['Nahtende', 'Weld end', 'Extrémité de soudure'],
  ['Nahtübergänge', 'Weld toes', 'Raccordements de soudure'],
  ['Stumpfnaht – Deckseite', 'Butt weld – face side', 'Soudure bout à bout – côté endroit'],
  ['Kehlnaht – Oberfläche', 'Fillet weld – surface', 'Soudure d’angle – surface'],
  ['Nahtoberfläche', 'Weld surface', 'Surface de la soudure'],
  ['Kehlnahtgeometrie', 'Fillet weld geometry', 'Géométrie de la soudure d’angle'],
  ['Nahtanfang und Wiederbeginn', 'Weld start and restart', 'Début et reprise de soudure'],
  ['Grundwerkstoff', 'Parent material', 'Matériau de base'],
  ['Nahtgeometrie – Stumpfnaht', 'Weld geometry – butt weld', 'Géométrie – soudure bout à bout'],
  ['Nahtgeometrie – Kehlnaht', 'Weld geometry – fillet weld', 'Géométrie – soudure d’angle'],
  ['Prüfbereich', 'Inspection area', 'Zone de contrôle'],
  ['Kriterium', 'criterion', 'critère'],
  ['Kriterien', 'criteria', 'critères'],
  ['Verbotsregel', 'Prohibition rule', 'Règle d’interdiction'],
  ['Messbare Oberflächenunregelmäßigkeit', 'Measurable surface imperfection', 'Défaut de surface mesurable'],
  ['UND-Verknüpfung zweier Messwerte', 'AND combination of two measurements', 'Combinaison ET de deux mesures'],
  ['Sichtbarer Bindefehler', 'Visible lack of fusion', 'Manque de fusion visible'],
  ['Wurzelmaß und kurze Unregelmäßigkeit', 'Root measurement and short imperfection', 'Mesure à la racine et défaut court'],
  ['Zwei Messstellen und Zusatzbedingungen', 'Two measurement points and additional conditions', 'Deux points de mesure et conditions supplémentaires'],
  ['Formel mit absoluter Höchstgrenze', 'Formula with absolute upper limit', 'Formule avec limite supérieure absolue'],
  ['Kehlnahtüberhöhung', 'Fillet weld reinforcement', 'Surépaisseur de soudure d’angle'],
  ['Wurzelüberhöhung', 'Root reinforcement', 'Surépaisseur à la racine'],
  ['Mindestwinkel', 'Minimum angle', 'Angle minimal'],
  ['Vorhandensein und Maße', 'Presence and dimensions', 'Présence et dimensions'],
  ['Variantenregel 509 / 511', 'Variant rule 509 / 511', 'Règle de variantes 509 / 511'],
  ['Wurzelrückfall', 'Root concavity', 'Retassure à la racine'],
  ['Anwendungsabhängige Entscheidung', 'Application-dependent decision', 'Décision dépendant de l’application'],
  ['Folgeunregelmäßigkeit fachlich bewerten', 'Technical assessment of resulting imperfection', 'Évaluer techniquement le défaut résultant'],
  ['Qualitative Fachbedingung', 'Qualitative technical condition', 'Condition technique qualitative'],
  ['Projektbezogene Entscheidung', 'Project-specific decision', 'Décision propre au projet'],
  ['Varianten- und Dickenlogik', 'Variant and thickness logic', 'Logique de variante et d’épaisseur'],
  ['Bezugsgröße aA / a', 'Reference value aA / a', 'Valeur de référence aA / a'],

  ['Riss', 'Crack', 'Fissure'],
  ['Endkraterriss', 'Crater crack', 'Fissure de cratère'],
  ['Oberflächenpore', 'Surface pore', 'Pore débouchant en surface'],
  ['Offener Endkraterlunker', 'Crater pipe', 'Retassure de cratère'],
  ['Bindefehler / Mikrobindefehler', 'Lack of fusion / micro lack of fusion', 'Manque de fusion / micro-manque de fusion'],
  ['Ungenügender Wurzeleinbrand', 'Incomplete root penetration', 'Pénétration incomplète à la racine'],
  ['Einbrandkerbe', 'Undercut', 'Caniveau'],
  ['Wurzelkerbe', 'Root undercut', 'Caniveau à la racine'],
  ['Zu große Nahtüberhöhung (Stumpfnaht)', 'Excess weld reinforcement (butt weld)', 'Surépaisseur excessive (soudure bout à bout)'],
  ['Zu große Nahtüberhöhung (Kehlnaht)', 'Excess weld reinforcement (fillet weld)', 'Surépaisseur excessive (soudure d’angle)'],
  ['Zu große Wurzelüberhöhung', 'Excess root penetration', 'Excès de pénétration'],
  ['Schroffer Nahtübergang (fehlerhaftes Nahtprofil)', 'Incorrect weld toe (imperfect weld profile)', 'Mauvais raccordement (profil incorrect de la soudure)'],
  ['Schweißgutüberlauf', 'Overlap', 'Débordement'],
  ['Verlaufenes Schweißgut / Decklagenunterwölbung', 'Sagging / underfill', 'Effondrement / manque d’épaisseur'],
  ['Durchbrand', 'Burn-through', 'Trou'],
  ['Übermäßige Ungleichschenkligkeit bei Kehlnähten', 'Excessive asymmetry of fillet weld', 'Asymétrie excessive de la soudure d’angle'],
  ['Wurzelporosität', 'Root porosity', 'Porosité à la racine'],
  ['Ansatzfehler', 'Poor restart', 'Mauvaise reprise'],
  ['Zu kleine Kehlnahtdicke', 'Insufficient throat thickness', 'Épaisseur de gorge insuffisante'],
  ['Zu große Kehlnahtdicke', 'Excessive throat thickness', 'Épaisseur de gorge excessive'],
  ['Zündstelle', 'Stray arc', 'Coup d’arc'],
  ['Spritzer', 'Spatter', 'Projections'],
  ['Anlauffarben (sichtbare Oxidschicht)', 'Temper colours (visible oxide film)', 'Couleurs de revenu (couche d’oxyde visible)'],
  ['Kantenversatz', 'Misalignment', 'Désalignement'],
  ['Schlechte Passung bei Kehlnähten', 'Poor fit-up for fillet welds', 'Mauvais ajustage des soudures d’angle'],

  ['Riss im zugänglichen Prüfbereich sichtbar?', 'Crack visible in the accessible inspection area?', 'Fissure visible dans la zone accessible au contrôle ?'],
  ['Endkraterriss sichtbar?', 'Crater crack visible?', 'Fissure de cratère visible ?'],
  ['Oberflächenpore vorhanden?', 'Surface pore present?', 'Pore débouchant en surface présent ?'],
  ['Größter Porendurchmesser d', 'Largest pore diameter d', 'Plus grand diamètre de pore d'],
  ['Offener Endkraterlunker vorhanden?', 'Crater pipe present?', 'Retassure de cratère présente ?'],
  ['Tiefe h', 'Depth h', 'Profondeur h'],
  ['Öffnungsmaß d', 'Opening dimension d', 'Dimension d’ouverture d'],
  ['Sichtbarer Bindefehler vorhanden?', 'Visible lack of fusion present?', 'Manque de fusion visible ?'],
  ['Höhe des ungenügenden Wurzeleinbrands h', 'Height of incomplete root penetration h', 'Hauteur de pénétration incomplète à la racine h'],
  ['Kurze Unregelmäßigkeit bestätigt?', 'Short imperfection confirmed?', 'Défaut court confirmé ?'],
  ['Weicher Übergang vorhanden?', 'Smooth transition present?', 'Raccordement doux présent ?'],
  ['Tiefe der Wurzelkerbe h', 'Root undercut depth h', 'Profondeur du caniveau à la racine h'],
  ['Nahtüberhöhung h', 'Weld reinforcement h', 'Surépaisseur h'],
  ['Breite b', 'Width b', 'Largeur b'],
  ['Nahtübergangswinkel α', 'Weld toe angle α', 'Angle de raccordement α'],
  ['Schweißgutüberlauf vorhanden?', 'Overlap present?', 'Débordement présent ?'],
  ['Art der Unregelmäßigkeit', 'Type of imperfection', 'Type de défaut'],
  ['509 – Verlaufenes Schweißgut', '509 – Sagging', '509 – Effondrement'],
  ['511 – Decklagenunterwölbung', '511 – Underfill', '511 – Manque d’épaisseur'],
  ['Höhe / Tiefe h', 'Height / depth h', 'Hauteur / profondeur h'],
  ['Durchbrand vorhanden?', 'Burn-through present?', 'Trou présent ?'],
  ['Unsymmetrische Kehlnaht ausdrücklich festgelegt?', 'Asymmetric fillet weld explicitly specified?', 'Soudure d’angle asymétrique explicitement spécifiée ?'],
  ['Tiefe des Wurzelrückfalls h', 'Root concavity depth h', 'Profondeur de la retassure à la racine h'],
  ['Wurzelporosität vorhanden?', 'Root porosity present?', 'Porosité à la racine présente ?'],
  ['Anwendungsvorgabe erfüllt?', 'Application requirement met?', 'Exigence d’application satisfaite ?'],
  ['Ansatzfehler vorhanden?', 'Poor restart present?', 'Mauvaise reprise présente ?'],
  ['Entstandene Folgeunregelmäßigkeit', 'Resulting imperfection', 'Défaut résultant'],
  ['Größerer Einbrand nachgewiesen?', 'Greater penetration demonstrated?', 'Pénétration supérieure démontrée ?'],
  ['Zündstelle vorhanden?', 'Stray arc present?', 'Coup d’arc présent ?'],
  ['Eigenschaften des Grundwerkstoffs beeinflusst?', 'Parent material properties affected?', 'Propriétés du matériau de base affectées ?'],
  ['Spritzer vorhanden?', 'Spatter present?', 'Projections présentes ?'],
  ['Anwendungsspezifische Vorgabe erfüllt?', 'Application-specific requirement met?', 'Exigence spécifique à l’application satisfaite ?'],
  ['Anlauffarben / sichtbare Oxidschicht vorhanden?', 'Temper colours / visible oxide film present?', 'Couleurs de revenu / couche d’oxyde visible présentes ?'],
  ['Bauteilvariante', 'Component variant', 'Variante de l’élément'],
  ['Kantenversatz h', 'Misalignment h', 'Désalignement h'],
  ['Spalt h', 'Gap h', 'Jeu h'],
  ['Sonderausgleich fachlich festgelegt?', 'Special compensation technically specified?', 'Compensation spéciale définie techniquement ?'],

  ['erfüllt', 'meets requirement', 'conforme'],
  ['nicht erfüllt', 'does not meet requirement', 'non conforme'],
  ['unvollständig', 'incomplete', 'incomplet'],
  ['Bewertung unvollständig', 'Assessment incomplete', 'Évaluation incomplète'],
  ['Fachentscheidung', 'Technical decision', 'Décision technique'],
  ['Fachentscheidung erforderlich', 'Technical decision required', 'Décision technique requise'],
  ['nicht anwendbar', 'not applicable', 'non applicable'],
  ['nicht bewertbar', 'not assessable', 'non évaluable'],
  ['vollständig', 'complete', 'complet'],
  ['einseitig', 'one-sided', 'unilatéral'],
  ['vorhanden', 'present', 'présent'],
  ['nicht vorhanden', 'not present', 'absent'],
  ['ja', 'yes', 'oui'],
  ['nein', 'no', 'non'],
  ['SOLL', 'REQUIRED', 'EXIGÉ'],
  ['IST', 'ACTUAL', 'CONSTATÉ'],
  ['Bewertung', 'Assessment', 'Évaluation'],
  ['Messwert', 'Measured value', 'Valeur mesurée'],
  ['Formel', 'Formula', 'Formule'],
  ['Bitte prüfen:', 'Please check:', 'Veuillez vérifier :'],
  ['nicht zugänglich', 'not accessible', 'non accessible'],
  ['Alle Kriterien anzeigen', 'Show all criteria', 'Afficher tous les critères'],
  ['Nur von den Messwerten abhängige Prüfkriterien anzeigen', 'Show only criteria dependent on measured values', 'Afficher uniquement les critères dépendant des mesures'],
  ['Anderes Ergebnis nach DIN EN ISO 5817:2014', 'Different result under DIN EN ISO 5817:2014', 'Résultat différent selon DIN EN ISO 5817:2014'],
  ['Details und Berechnungsgrundlage anzeigen', 'Show details and calculation basis', 'Afficher les détails et la base de calcul'],
  ['Anforderung erfüllt', 'Requirement met', 'Exigence satisfaite'],
  ['Anforderung nicht erfüllt', 'Requirement not met', 'Exigence non satisfaite'],
  ['Bewertung noch nicht abschließend', 'Assessment not yet final', 'Évaluation pas encore définitive'],
  ['Bericht wird geöffnet …', 'Opening report …', 'Ouverture du rapport…'],

  ['DIN EN ISO 5817 Prüfbericht', 'DIN EN ISO 5817 inspection report', 'Rapport de contrôle DIN EN ISO 5817'],
  ['Zurück zur Prüfung', 'Back to inspection', 'Retour au contrôle'],
  ['Bericht nach DIN EN ISO 5817:2023', 'Report to DIN EN ISO 5817:2023', 'Rapport selon DIN EN ISO 5817:2023'],
  ['Vergleichsbericht nach DIN EN ISO 5817:2014', 'Comparison report to DIN EN ISO 5817:2014', 'Rapport comparatif selon DIN EN ISO 5817:2014'],
  ['Vergleich nach älterer Normausgabe.', 'Comparison with the earlier edition.', 'Comparaison avec l’ancienne édition.'],
  ['Maßgebend bleibt die Ausgabe 2023.', 'The 2023 edition remains governing.', 'L’édition 2023 reste applicable.'],
  ['Normausgabe', 'Standard edition', 'Édition de la norme'],
  ['Prüfstatus', 'Inspection status', 'Statut du contrôle'],
  ['Prüfstatus:', 'Inspection status:', 'Statut du contrôle :'],
  ['Gesamtergebnis', 'Overall result', 'Résultat global'],
  ['Vorgaben, Messung und Berechnung', 'Requirements, measurement and calculation', 'Exigences, mesure et calcul'],
  ['Berechnung', 'Calculation', 'Calcul'],
  ['Hinweise', 'Notes', 'Remarques'],
  ['Verantwortlichkeit:', 'Responsibility:', 'Responsabilité :'],
  ['Der Prüfer ist für Inhalt und Richtigkeit dieses Berichts verantwortlich.', 'The inspector is responsible for the content and accuracy of this report.', 'Le contrôleur est responsable du contenu et de l’exactitude de ce rapport.'],
  ['Datum:', 'Date:', 'Date :'],
  ['TESTSYSTEM:', 'TEST SYSTEM:', 'SYSTÈME DE TEST :'],
  ['Dieser Bericht ist noch nicht zur produktiven Verwendung freigegeben.', 'This report has not yet been approved for production use.', 'Ce rapport n’est pas encore approuvé pour une utilisation en production.'],
  ['Ergänzende Prüfdaten', 'Additional inspection data', 'Données de contrôle complémentaires'],
  ['Prüferqualifikation', 'Inspector qualification', 'Qualification du contrôleur'],
  ['Befunddetails zur Prüfposition', 'Finding details for the inspection position', 'Détails du constat pour la position de contrôle'],
  ['schematisch – nicht geprüft', 'schematic – not inspected', 'schématique – non contrôlé'],
  ['nicht geprüft', 'not inspected', 'non contrôlé'],
  ['Direkt gemessenes aA', 'Directly measured aA', 'aA mesuré directement'],
  ['Messtechnische Toleranz', 'Measurement tolerance', 'Tolérance de mesure'],
  ['Messlinie', 'Measurement line', 'Ligne de mesure'],
  ['Wurzelpunkt bis m auf der Winkelhalbierenden', 'Root point to m on the angle bisector', 'Point de racine jusqu’à m sur la bissectrice']
];

const PHRASES = new Map(ASSISTANT_TRANSLATIONS.map(row => [row[0], row]));

export function translate(value) {
  const text = String(value ?? '');
  if (locale === 'de' || !text) return text;
  if (locale === 'es') return translateSpanish(text);
  const exact = PHRASES.get(text);
  if (exact) return exact[locale === 'en' ? 1 : 2];
  const achieved = text.match(/^([BCD]) erreicht$/);
  if (achieved) return locale === 'en' ? achieved[1] + ' achieved' : 'Niveau ' + achieved[1] + ' atteint';
  const fulfilled = text.match(/^([BCD]) erfüllt$/);
  if (fulfilled) return locale === 'en' ? fulfilled[1] + ' met' : 'Niveau ' + fulfilled[1] + ' conforme';
  const notFulfilled = text.match(/^([BCD]) nicht erfüllt$/);
  if (notFulfilled) return locale === 'en' ? notFulfilled[1] + ' not met' : 'Niveau ' + notFulfilled[1] + ' non conforme';
  const print = text.match(/^Bericht (2014|2023) drucken$/);
  if (print) return locale === 'en' ? 'Print ' + print[1] + ' report' : 'Imprimer le rapport ' + print[1];
  const count = text.match(/^(\d+) (Kriterium|Kriterien)$/);
  if (count) return count[1] + ' ' + translate(count[2]);
  for (const title of ['Stumpfnahtbewertung', 'Kehlnahtbewertung', 'Schweißnaht mit Qualität']) {
    if (text.startsWith(title + ' | ')) return translate(title) + text.slice(title.length);
  }
  const library = text.match(/^Regelbibliothek (.+) \| (\d+) aktive V1-Kriterien \| geschützte serverseitige Berechnung$/);
  if (library) {
    return locale === 'en'
      ? 'Rule library ' + library[1] + ' | ' + library[2] + ' active V1 criteria | protected server-side calculation'
      : 'Bibliothèque de règles ' + library[1] + ' | ' + library[2] + ' critères V1 actifs | calcul protégé côté serveur';
  }
  return text;
}

const ATTRIBUTES = ['placeholder', 'title', 'aria-label', 'alt', 'data-closed-label', 'data-open-label'];
const SKIP_SELECTOR = '[translate="no"], script, style, textarea, code';

export function translateNode(node) {
  if (node.parentElement?.closest(SKIP_SELECTOR)) return;
  const source = node.nodeValue || '';
  const trimmed = source.trim();
  if (!trimmed) return;
  const target = translate(trimmed);
  if (target === trimmed) return;
  // Options without explicit values inherit textContent. Keep submitted data stable.
  const option = node.parentElement;
  if (option?.localName === 'option' && !option.hasAttribute('value')) {
    option.setAttribute('value', option.value);
  }
  node.nodeValue = source.replace(trimmed, target);
}

function translateAttributes(element) {
  if (element.closest?.(SKIP_SELECTOR)) return;
  for (const attribute of ATTRIBUTES) {
    const source = element.getAttribute?.(attribute);
    if (!source) continue;
    const target = translate(source);
    if (target !== source) element.setAttribute(attribute, target);
  }
}

export function translateTree(root = document) {
  if (locale === 'de' || !root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    translateNode(root);
    return;
  }
  const owner = root.ownerDocument || root;
  const walker = owner.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) translateNode(walker.currentNode);
  translateAttributes(root);
  for (const element of root.querySelectorAll?.('*') || []) translateAttributes(element);
}

function installLanguageSelector() {
  if (document.querySelector('.assistant-language-switcher')) return;
  const host = document.querySelector('.site-header-inner');
  if (!host) return;
  const nav = document.createElement('nav');
  nav.className = 'assistant-language-switcher';
  nav.setAttribute('aria-label', SELECTOR_LABELS[locale]);
  for (const code of Object.keys(LOCALE_TAGS)) {
    const url = new URL(location.href);
    url.searchParams.set('lang', code);
    const link = document.createElement('a');
    link.href = url.href;
    link.lang = code;
    link.hreflang = code;
    link.textContent = code.toUpperCase();
    if (code === locale) {
      link.setAttribute('aria-current', 'page');
      link.addEventListener('click', event => event.preventDefault());
    }
    nav.append(link);
  }
  host.append(nav);
}

function start() {
  document.documentElement.lang = locale;
  if (document.querySelector('title')?.translate !== false) document.title = translate(document.title);
  installLanguageSelector();
  translateTree(document.body);
  if (locale !== 'de') {
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') translateNode(record.target);
        if (record.type === 'attributes') translateAttributes(record.target);
        for (const node of record.addedNodes) translateTree(node);
      }
    }).observe(document.body, { childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES, subtree: true });
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
