const walkthroughs = [

    // MISSION 00 – Tekniska förberedelser
    [
        'Öppna projektuppgiften, sida 3. Kontrollera verktyg och om labb krävs.',
        'Jämför gruppens redan utförda kontroller; dokumentera status utan att återupprepa dem.',
        'Bekräfta att arbetet sker inom tillåten miljö.',
        'Rätt svar: labb är frivillig. Dokumentanalys räcker; fungerande anslutning är inte ett säkerhetsbevis.'
    ],

    // MISSION 01 – Projektinstruktioner
    [
        'Öppna relevanta nätverks- och processdokument. Läs zonens namn och process.',
        'Beskriv systemgränsen, ingående tillgångar och relevanta kommunikationsgränser.',
        'Bekräfta anmälan i Discord och fördela uppgifter med en granskare per leverans.',
        'Kontrollsvar: systemgränsen ska vara tydligt definierad. Relevanta conduits och externa beroenden ska ingå enligt projektuppgiften.'
    ],

    // MISSION 02 – Nätverkskartläggning
    [
        'Läs nätverkstopologin och trafikmatrisen. Markera den tilldelade zonen och varje relevant förbindelse.',
        'Jämför IP-planen och processdokumentationen. Lägg till nät, utrustning och dokumenterade protokoll i portalens nätverksbyggare.',
        'Kontrollera nätverksenhetsdokumentationen och skilj primär kommunikation från eventuella reservvägar. Markera motstridiga uppgifter.',
        'Kontrollsvar: nätverkskartan ska visa dokumenterat nuläge, kommunikationsriktningar, zoner och gränsskydd. Skilj verifierade uppgifter från antaganden.'
    ],

    // MISSION 03 – Tillgångsregister
    [
        'Öppna INV-001 och identifiera tillgångar inom projektets avgränsning.',
        'Läs OT-002 och jämför funktioner, modeller och versioner med registret.',
        'Motivera kritikalitet utifrån processpåverkan; skilj nätverksenheter från fysiska komponenter.',
        'Kontrollsvar: varje tillgång ska ha identifierare, funktion, modell, version, zon, kritikalitet och källhänvisning där uppgifterna finns. Okända värden ska förbli okända.'
    ],

    // MISSION 04 – Fyndregister
    [
        'Läs relevanta processdokument, nätverksenhetskort och säkerhetsdokument. Skapa fynd-ID för varje identifierad brist.',
        'Beskriv brist, tillgång, källavsnitt och möjlig konsekvens. Skilj faktisk incident från tänkbart scenario.',
        'Jämför trafikmatris och befintliga skydd; notera eventuella konflikter.',
        'Kontrollsvar: varje fynd ska vara spårbart till dokumentation eller teknisk observation. Hypoteser får inte presenteras som verifierade sårbarheter.'
    ],

    // MISSION 05 – Riskbedömning
    [
        'Läs ZCR1 och ZCR2. Fastställ systemgräns och använd kursens konsekvens- och sannolikhetskriterier.',
        'Skriv ett scenario per rad: orsak, händelse, konsekvens, befintliga skydd och källor.',
        'Bedöm sannolikhet och konsekvens med kursens matris, jämför RISK-001 och prioritera även conduit-risker.',
        'Metodsvar: en riskbedömning ska vara motiverad och spårbar. Exakt riskklass kräver en bedömning av kriterier, exponering och befintliga skydd.'
    ],

    // MISSION 06 – Målsäkerhetsnivå
    [
        'Läs ZCR3 och föreläsningarna om säkerhetsnivåer. Kontrollera dokumenterad zonindelning.',
        'Koppla prioriterade risker till önskad skyddsnivå för zon och conduits.',
        'Motivera angriparförmåga och skillnad mellan dokumenterad nivå, mål och uppnått skydd.',
        'Kontrollsvar: en dokumenterad säkerhetsnivå är inte i sig bevis på uppnådd säkerhetsnivå. Mål-SL ska motiveras utifrån riskanalysen.'
    ],

    // MISSION 07 – CVE-analys
    [
        'Läs CIS-002 och matcha inventeringens produkt och version mot leverantörens advisory.',
        'Registrera CVE, CVSS-version, vektor, poäng, källa och eventuell KEV-status.',
        'Bedöm tillgångskritikalitet och exponering separat och prioritera med motivering.',
        'Rätt metod: CVSS är inte verksamhetsrisk. Verifiera produkt, firmware och aktuell primärkälla innan ni fastställer att en CVE är tillämplig.'
    ],

    // MISSION 08 – Åtgärder och framtida karta
    [
        'Utgå från riskregistret och skapa åtgärds-ID med koppling till risk-ID.',
        'Rita en separat framtidskarta med föreslagna gränser och endast nödvändiga flöden.',
        'Planera test, godkännande, underhållsfönster, återställning och ny riskbedömning.',
        'Metodsvar: segmentering kan minska risken för spridning mellan system. Bevara nödvändig kommunikation, testa driftpåverkan och bedöm restrisk efter åtgärd.'
    ],

    // MISSION 09 – Övervakning
    [
        'Läs CIS-003 och CIS-004. Koppla varje prioriterad risk till loggkälla och detektionsidé.',
        'Beskriv normalbild, larmvillkor, prioritet, ansvarig och eskalering.',
        'Planera passiv övervakning där lämpligt; verifiera loggkällor och samordna incidentåtgärder med drift.',
        'Metodsvar: avvikande kommunikation mellan industriella system kan motivera larm och verifiering. Automatisk blockering kräver driftbedömning.'
    ],

    // MISSION 10 – Rapport
    [
        'Öppna projektuppgift sida 2 och 4. Skapa rapportens åtta rubriker.',
        'Flytta kartor och register till bilagor; skriv analys och motiveringar i huvudtexten.',
        'Kontrollera varje fynds dokument och avsnitt, varje åtgärds risk-ID, arbetsfördelning och AI-bilaga.',
        'Kontrollsvar: max 10 sidor exklusive försättsblad, källor och bilagor. Executive summary och AI-bilaga max en halv sida vardera.'
    ],

    // MISSION 11 – Presentation
    [
        'Lämna rapport till lärare och motgrupp senast 4 januari.',
        'Öva presentation på högst 10 minuter och låt alla svara på frågor om hela rapporten.',
        'Läs motgruppens rapport och förbered sakliga frågor om belägg, risk och åtgärder.',
        'Kontrollsvar: redovisning 8 januari 2027, opponering cirka 10 minuter. Alla ska kunna förklara hela rapporten.'
    ]

];


function walkthrough(i){

    let d = el('details', '', 'walkthrough');

    d.append(
        el('summary', 'Visa steg-för-steg med kontrollsvar')
    );

    let list = el('ol', '');

    walkthroughs[i]
        .slice(0, -1)
        .forEach(t => list.append(el('li', t)));

    let answer = el('details', '', 'answer');

    answer.append(
        el('summary', 'Visa rätt svar / källbelagt exempel'),
        el('p', walkthroughs[i].at(-1))
    );

    d.append(
        list,
        answer,
        el(
            'p',
            'Kontrollera originalkällan. Där flera bedömningar är möjliga visas metodstöd, inte ett påhittat facit.',
            'source'
        )
    );

    return d;
}