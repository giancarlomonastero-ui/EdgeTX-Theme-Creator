import React, { useMemo, useRef, useState } from 'react';

type Lang = 'it' | 'en';

interface GuidePageProps {
  lang: Lang;
}

interface GuideProcedure {
  heading: string;
  steps: string[];
  expectedResult: string;
  troubleshooting: string[];
}

interface GuideSection {
  id: string;
  title: string;
  summary: string;
  paragraphs?: string[];
  procedures?: GuideProcedure[];
  notes?: string[];
}

interface GuideCopy {
  pageTitle: string;
  pageSubtitle: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  noResults: string;
  resultsHeading: string;
  tocHeading: string;
  expectedResultLabel: string;
  troubleshootingLabel: string;
  notesLabel: string;
  closingHeading: string;
  closingNote: string;
  sections: GuideSection[];
}

const GUIDE_CONTENT: Record<Lang, GuideCopy> = {
  it: {
    pageTitle: 'Guida all’uso di EdgeTX Theme Designer v.2.1',
    pageSubtitle:
      'Istruzioni passo per passo per creare, modificare, esportare e installare temi colore e schermate di avvio (Splash Screen) per radio EdgeTX con schermo a colori.',
    searchLabel: 'Cerca nella guida',
    searchPlaceholder: 'Cerca nella guida',
    clearSearch: 'Azzera ricerca',
    noResults: 'Nessun risultato trovato',
    resultsHeading: 'Risultati della ricerca',
    tocHeading: 'Indice degli argomenti',
    expectedResultLabel: 'Risultato atteso',
    troubleshootingLabel: 'Problemi comuni e soluzioni',
    notesLabel: 'Note importanti',
    closingHeading: 'Nota sul progetto',
    closingNote:
      'EdgeTX Theme Designer è un progetto in piena evoluzione. Segue lo sviluppo di EdgeTX e viene aggiornato per accompagnare le nuove versioni del sistema e le funzionalità che verranno introdotte. Anche questa guida verrà aggiornata man mano che l’app evolve.',
    sections: [
      {
        id: 'quick-start',
        title: '1. Primo tema da zero: esempio pratico completo',
        summary:
          'Percorso guidato dal primo avvio dell’applicazione fino all’esportazione del primo pacchetto ZIP pronto per la radio.',
        paragraphs: [
          'Un tema EdgeTX è un insieme di file che definisce i colori dell’interfaccia della radio (salvati in un file di testo chiamato theme.yml), l’eventuale immagine di sfondo e le immagini di anteprima mostrate nel menu della radio. Il codice colore usato dai moduli dell’editor è il formato esadecimale (HEX), cioè un simbolo # seguito da sei caratteri alfanumerici (ad esempio #105C98).',
          'All’apertura del sito viene mostrato subito l’editor principale in inglese. Tutte le modifiche che esegui vengono salvate automaticamente nella memoria locale del browser mentre lavori, ma per usare il tema sulla radio dovrai esportare il pacchetto ZIP finale.'
        ],
        procedures: [
          {
            heading: 'Creare ed esportare il tuo primo tema in 8 passaggi',
            steps: [
              'Imposta la lingua: nella barra in alto a destra, clicca sulla bandiera italiana (Italiano). L’interfaccia e la guida passano subito in italiano.',
              'Verifica di trovarti nella vista principale cliccando su Editor nella barra in alto (su smartphone apri prima il menu in alto a destra).',
              'Modifica un colore dalla sezione Preview: clicca sulla barra superiore blu dello schermo simulato. Nel riquadro ISPEZIONA COLORE E MODIFICA compare la variabile secondary1 con il suo selettore di colore e il codice HEX.',
              'Scegli un nuovo colore cliccando sul quadrato colorato oppure digitando un codice valido nel campo HEX (ad esempio #1E3A8A). La Preview si aggiorna in tempo reale.',
              'Se vuoi controllare altri elementi grafici, clicca sui pulsanti screenshot1, screenshot2 e screenshot3 sotto alla Preview per vedere le altre schermate simulate e ripeti la modifica dei colori su barre, pulsanti, cornici o cursore di selezione.',
              'Nella sezione Personalizzazione Assets, lascia lo sfondo predefinito oppure clicca su GALLERY nella riga Sfondo Schermo (PNG) per scegliere uno sfondo gratuito online, oppure su RIMUOVI se preferisci uno sfondo a tinta unita controllato dalla variabile secondary3.',
              'Vai nel riquadro Setup Progetto: compila Nome Tema (ad esempio Mio Primo Tema), Autore e Info. Poi seleziona la risoluzione del tuo radiocomando sotto Risoluzione Target & Radio Compatibili (ad esempio 480×272 oppure 800×480).',
              'Clicca su Esporta Tema, attendi qualche secondo che la barra di avanzamento completi i tre screenshot e conferma l’avviso finale. Il browser scaricherà il file ZIP del tuo tema.'
            ],
            expectedResult:
              'Ottieni un file ZIP chiamato mio_primo_tema_<risoluzione>.zip contenente theme.yml, l’immagine di sfondo dimensionata correttamente, screenshot1.png, screenshot2.png, screenshot3.png e logo.png.',
            troubleshooting: [
              'Se il campo HEX non accetta ciò che scrivi, controlla di iniziare con # e di usare solo cifre da 0 a 9 e lettere dalla A alla F (massimo 6 caratteri dopo #).',
              'Se durante l’esportazione il browser blocca il download, consenti il salvataggio automatico dei file nelle impostazioni del browser e riprova cliccando su Esporta Tema.'
            ]
          }
        ]
      },
      {
        id: 'interface-language',
        title: '2. Panoramica dell’interfaccia e selettore lingua',
        summary:
          'Come orientarsi tra barra superiore, menu desktop e mobile, e come cambiare lingua tra italiano e inglese.',
        paragraphs: [
          'La barra superiore di EdgeTX Theme Designer v.2.1 contiene il selettore di lingua (bandiera italiana e bandiera britannica) e le voci principali: Editor (Designer in inglese), Gallery, Splash Screen, Guida (Help in inglese), Sito Ufficiale EdgeTX e SkyRaccoon. Gli ultimi due link aprono siti esterni in una nuova scheda del browser.',
          'Su computer desktop, l’area di lavoro dell’Editor mostra a sinistra i pannelli ISPEZIONA COLORE E MODIFICA, Setup Progetto e Supporto, e a destra la Preview con Personalizzazione Assets. Su smartphone e schermi stretti, i menu della barra superiore si raccolgono nel pulsante di menu in alto a destra e i pannelli si dispongono in sequenza verticale per facilitare l’uso tattile.'
        ],
        procedures: [
          {
            heading: 'Cambiare lingua in qualsiasi momento',
            steps: [
              'Individua le due bandiere circolari nella parte alta dell’intestazione.',
              'Clicca sulla bandiera italiana (Italiano) per passare all’italiano oppure su quella britannica (English) per passare all’inglese.'
            ],
            expectedResult:
              'Tutti i menu, le etichette dei comandi, le descrizioni delle variabili colore, la Gallery, lo Splash Screen e l’intera Guida si aggiornano immediatamente senza ricaricare la pagina. La lingua scelta viene salvata nella sessione locale del browser.',
            troubleshooting: [
              'Se al primo avvio l’app si apre in inglese, è il comportamento predefinito in assenza di una sessione salvata: seleziona la bandiera italiana una sola volta e la preferenza verrà memorizzata.',
              'Se usi Pulisci Cache Sito, la lingua tornerà a quella predefinita (inglese) fino a una nuova selezione.'
            ]
          }
        ]
      },
      {
        id: 'preview-color-inspection',
        title: '3. Preview interattiva e modifica delle variabili colore',
        summary:
          'Come esplorare screenshot1, screenshot2 e screenshot3 e modificare tutte le variabili colore del tema.',
        paragraphs: [
          'EdgeTX usa variabili colore con nomi fissi (ad esempio PRIMARY1, FOCUS, WARNING) per colorare testi, barre, pulsanti e avvisi in tutta la radio. La Preview simula fedelmente tre viste chiave dell’interfaccia EdgeTX a proporzioni 800×480.',
          'Nella vista screenshot1 vedi la barra superiore (orologio, data, batteria, icone audio/segnale), una tabella canali CH1–CH10, l’etichetta e l’area immagine del modello e gli slider laterali e inferiori. Nella vista screenshot2 vedi la schermata MIXES con le icone di sistema in alto e le righe canali CH1–CH6. Nella vista screenshot3 vedi l’icona di avviso, il riquadro Quick Menu (Manage Models, Channel Monitor, Model Setting, Radio Setting, UI Setup), il campo MODE in modifica, la tastiera virtuale, due interruttori a scorrimento cliccabili e quattro pulsanti di stato.'
        ],
        procedures: [
          {
            heading: 'Ispezionare e cambiare un colore dalla Preview',
            steps: [
              'Nella sezione Preview, seleziona uno dei tre pulsanti in basso: screenshot1, screenshot2 o screenshot3.',
              'Tocca o clicca direttamente sull’elemento grafico di cui vuoi cambiare il colore (ad esempio una riga del mixer, un tasto della tastiera, il triangolo di avviso o una voce del Quick Menu).',
              'Osserva il riquadro ISPEZIONA COLORE E MODIFICA: mostra il nome tecnico della variabile (ad esempio primary1, focus, edit, active, warning, qm_bg, qm_fg) e una breve spiegazione di ciò che controlla in EdgeTX.',
              'Clicca sul quadrato colorato per aprire il selettore visuale del sistema operativo oppure modifica il testo nel campo HEX.',
              'Nella vista screenshot3 puoi anche cliccare sulla parte interna dei due interruttori arrotondati per alternare lo stato tra focus e secondary2 e ispezionare entrambi i colori.'
            ],
            expectedResult:
              'La Preview riflette istantaneamente il nuovo colore su tutti gli elementi collegati alla variabile modificata.',
            troubleshooting: [
              'Se cliccando su un elemento selezioni una variabile diversa da quella desiderata (ad esempio lo sfondo generale secondary3 invece di un testo sottile), ingrandisci la finestra del browser oppure clicca con precisione sul testo o sul bordo dell’elemento.',
              'Nota sulle variabili esportate: il file theme.yml esporta sempre 13 variabili (PRIMARY1, PRIMARY2, PRIMARY3, SECONDARY1, SECONDARY2, SECONDARY3, FOCUS, EDIT, ACTIVE, WARNING, DISABLED, QM_BG, QM_FG). Nell’anteprima attuale non è presente un elemento cliccabile dedicato alla variabile DISABLED, che mantiene quindi il valore predefinito (#888C88) o quello eventualmente importato da un file .yml.'
            ]
          }
        ],
        notes: [
          'Riepilogo rapido delle variabili principali: primary1 controlla testi statici e linee; primary2 barre, header e tasti standard; primary3 icone menu e tacche segnale superiori; secondary1 valori dinamici, barre superiori e indicatori canali; secondary2 etichette secondarie e bordi; secondary3 sfondo generale dello schermo; focus cursore di selezione; edit campo in modifica; active stato attivo/ON; warning allarmi e triangolo di pericolo; disabled elementi non attivi; qm_bg e qm_fg rispettivamente sfondo e primo piano del Quick Menu.'
        ]
      },
      {
        id: 'assets-gallery',
        title: '4. Personalizzazione Assets e Gallery Sfondi HD',
        summary:
          'Come impostare immagine di sfondo, immagine del modello ed etichetta del modello, e come scegliere sfondi dalla Gallery online.',
        paragraphs: [
          'Il pannello Personalizzazione Assets ti permette di personalizzare tre elementi visivi della Preview: Etichetta Modello, Immagine Modello (PNG) e Sfondo Schermo (PNG).',
          'È fondamentale distinguere il ruolo di questi elementi: Etichetta Modello e Immagine Modello (PNG) vengono usati esclusivamente per comporre i tre screenshot di anteprima del tema (screenshot1.png, screenshot2.png, screenshot3.png e logo.png), mentre nel pacchetto del tema viene esportata solo l’immagine di sfondo.'
        ],
        procedures: [
          {
            heading: 'Personalizzare etichetta e immagine del modello (solo per gli screenshot)',
            steps: [
              'Nel riquadro Personalizzazione Assets, individua il campo Etichetta Modello e digita il nome da mostrare sopra l’immagine del modello nella vista screenshot1 (il testo viene convertito automaticamente in maiuscolo).',
              'Sotto Immagine Modello (PNG) (dimensione massima consigliata MAX 300x280px), clicca su CARICA e seleziona un file PNG dal tuo dispositivo.',
              'Per ripristinare il segnaposto predefinito dell’area modello, clicca su RIMUOVI accanto a CARICA.'
            ],
            expectedResult:
              'L’etichetta e il modello appaiono subito nella parte destra di screenshot1 e saranno inclusi nelle anteprime esportate.',
            troubleshooting: [
              'Se nell’area del modello compare il riquadro tratteggiato No Model Image al primo avvio, è normale: carica un tuo file PNG con sfondo trasparente per visualizzare l’immagine del modello.',
              'Se il file non viene caricato, verifica che sia un’immagine PNG valida.'
            ]
          },
          {
            heading: 'Caricare, scegliere dalla Gallery o rimuovere lo sfondo',
            steps: [
              'Per usare un’immagine dal tuo computer o smartphone, clicca su CARICA sotto Sfondo Schermo (PNG) (dimensione massima consigliata MAX 800x480px, formato PNG).',
              'In alternativa, clicca su GALLERY sotto Sfondo Schermo (PNG) oppure su Gallery nella barra superiore per aprire la pagina Gallery Sfondi HD (archivio di sfondi gratuiti 800x480 ospitati online).',
              'Nella pagina Gallery Sfondi HD, clicca direttamente sull’anteprima oppure sul pulsante Usa come sfondo sotto l’immagine scelta per applicarla al progetto e tornare subito nell’Editor. Puoi anche cliccare su Scarica per aprire e salvare l’immagine originale in una nuova scheda.',
              'Se preferisci un tema senza immagine di sfondo, torna in Personalizzazione Assets e clicca su RIMUOVI sotto Sfondo Schermo (PNG).'
            ],
            expectedResult:
              'Con un’immagine attiva, lo sfondo appare dietro tutte e tre le schermate della Preview; in esportazione verrà ridimensionato alla risoluzione target scelta. Se hai rimosso lo sfondo, l’esportazione genererà un file sfondo uniforme nel colore della variabile secondary3.',
            troubleshooting: [
              'Se vedi il messaggio Impossibile caricare la galleria da Google Drive, controlla la connessione Internet o eventuali estensioni del browser che bloccano le richieste verso googleapis.com.',
              'Per garantire piena qualità su RadioMaster TX16S MK3 (800×480) ed evitare sfocature in scalatura verso risoluzioni più alte, parti sempre da un’immagine a 800×480 pixel.'
            ]
          }
        ]
      },
      {
        id: 'project-setup-save-import',
        title: '5. Setup Progetto, importazione .yml e salvataggio del lavoro',
        summary:
          'Differenza tra salvataggio automatico nel browser ed esportazione dei file, compilazione dei metadati, scelta della risoluzione target e importazione di temi .yml esistenti.',
        paragraphs: [
          'Nel pannello Setup Progetto configuri i dati identificativi del tema (Nome Tema, Autore, Info) che verranno scritti nella sezione summary del file theme.yml, scegli la risoluzione dello schermo della radio e gestisci importazione, esportazione e azzeramento della sessione.',
          'Salvataggio del lavoro vs Esportazione: l’app salva automaticamente la tua sessione corrente nella memoria locale del browser (localStorage), conservando colori, Nome Tema, Autore, Info, immagine modello, immagine sfondo, Etichetta Modello e lingua anche se chiudi o aggiorni la pagina. Questo salvataggio locale però rimane solo su quel browser e dispositivo, e NON salva la risoluzione target selezionata (che al ricaricamento torna al valore predefinito 480×272). Per conservare il lavoro in modo permanente o trasferirlo sulla radio, devi sempre esportare il tema.'
        ],
        procedures: [
          {
            heading: 'Configurare metadati e risoluzione target',
            steps: [
              'In Setup Progetto, compila i campi Nome Tema, Autore e Info.',
              'Sotto Risoluzione Target & Radio Compatibili, clicca su una delle quattro opzioni disponibili in base alla tua radio:',
              'Seleziona 320×240 per Radiomaster GX10 Max.',
              'Seleziona 480×272 (valore predefinito) per RadioMaster TX16S MK1/MK2, Eachine TX16S, Jumper T16/T18/T15, FrSky Horus X10/X10S, FlySky PL18/PL18EV/PL18U, HelloRadioSky V16 o FatFish F16.',
              'Seleziona 480×320 per Radiomaster TX15/GX15, FlySky ST16 o Jumper T15-pro/T22.',
              'Seleziona 800×480 per RadioMaster TX16S MK3.'
            ],
            expectedResult:
              'L’opzione scelta risulta evidenziata e determinerà le dimensioni esatte e il nome del file di sfondo PNG al momento dell’esportazione ZIP.',
            troubleshooting: [
              'Dopo un ricaricamento della pagina, controlla sempre di aver selezionato di nuovo la risoluzione target corretta prima di cliccare su Esporta Tema, perché il selettore riparte sempre da 480×272.',
              'Se usi EdgeTX v2.8 o superiore (EdgeTX v2.8+), verifica sul manuale della tua radio la risoluzione nativa dello schermo prima di esportare.'
            ]
          },
          {
            heading: 'Importare un tema esistente (.yml)',
            steps: [
              'Nel riquadro Setup Progetto, clicca su Importa .yml.',
              'Seleziona dal tuo dispositivo un file .yml di un tema EdgeTX esistente (accetta valori esadecimali nel formato 0xRRGGBB, #RRGGBB o RRGGBB e gestisce anche eventuali prefissi color_theme_).'
            ],
            expectedResult:
              'I campi Nome Tema, Autore, Info e tutti i colori letti dal file vengono caricati immediatamente nella Preview e nell’Editor.',
            troubleshooting: [
              'Se compare Errore nel caricamento del file .yml., verifica che il file scelto sia un file di testo .yml valido e non un intero archivio .zip (in tal caso estrai prima theme.yml dallo ZIP).',
              'L’importazione .yml carica i colori e i metadati testuali, ma non include le immagini PNG: se il tema usa uno sfondo personalizzato, caricalo manualmente in Personalizzazione Assets.'
            ]
          },
          {
            heading: 'Azzerare il progetto con Pulisci Cache Sito',
            steps: [
              'In alto a destra nel riquadro Setup Progetto, clicca su Pulisci Cache Sito.',
              'Leggi l’avviso di conferma e premi OK solo se desideri davvero cancellare i dati non salvati dalla memoria del browser.'
            ],
            expectedResult:
              'La memoria locale della sessione viene svuotata e la pagina si ricarica con i colori, i testi e gli asset iniziali (e lingua predefinita inglese).',
            troubleshooting: [
              'Prima di usare Pulisci Cache Sito, esegui sempre Esporta Tema se vuoi conservare una copia del tema corrente.'
            ]
          }
        ]
      },
      {
        id: 'export-theme',
        title: '6. Esportazione del pacchetto tema (ZIP)',
        summary:
          'Come generare il pacchetto ZIP finale del tema e quali file produce per ciascuna risoluzione.',
        paragraphs: [
          'L’esportazione raccoglie in un unico archivio ZIP il file di configurazione theme.yml, lo sfondo PNG nella risoluzione selezionata e le anteprime grafiche generate automaticamente dalla Preview.',
          'Nome dei file di sfondo generati in base alla risoluzione: 320×240 produce background_320x240.png; 480×272 produce background_480x272.png; 480×320 produce background_480x320.png; 800×480 produce background.png. Le anteprime screenshot1.png, screenshot2.png e screenshot3.png vengono sempre generate a 418×237 pixel e logo.png a 225×128 pixel.'
        ],
        procedures: [
          {
            heading: 'Esportare il tema in formato ZIP',
            steps: [
              'Verifica in Setup Progetto di aver inserito il Nome Tema desiderato e selezionato la risoluzione corretta sotto Risoluzione Target & Radio Compatibili.',
              'Clicca su Esporta Tema. Il pulsante mostra Esportazione... e in cima alla pagina compare la barra di avanzamento.',
              'Attendi senza chiudere la scheda mentre l’app scorre automaticamente le tre schermate (Generazione Screenshot 1/3, 2/3, 3/3) e comprime il pacchetto.',
              'Quando compare l’avviso Creazione del pacchetto terminata!, conferma con OK e controlla la cartella Download del tuo dispositivo.'
            ],
            expectedResult:
              'Viene scaricato un file chiamato <nome_tema>_<risoluzione>.zip (gli spazi nel nome vengono sostituiti con _; se Nome Tema è vuoto, il file si chiama theme_<risoluzione>.zip). All’interno trovi: theme.yml, il file sfondo PNG della tua risoluzione, screenshot1.png, screenshot2.png, screenshot3.png e logo.png.',
            troubleshooting: [
              'Non cambiare scheda del browser e non ridurre a icona la finestra durante l’esportazione, altrimenti la cattura automatica degli screenshot può rallentare o risultare incompleta.',
              'Se compare Si è verificato un errore durante la generazione del pacchetto., prova a ricaricare un’immagine PNG locale per sfondo o modello (in caso di immagine esterna bloccata dal browser) e ripeti l’esportazione.'
            ]
          }
        ]
      },
      {
        id: 'splash-screen',
        title: '7. Creazione ed esportazione dello Splash Screen',
        summary:
          'Come scaricare o personalizzare con testo, font, colori ed effetti l’immagine di avvio splash.png per la radio.',
        paragraphs: [
          'Lo Splash Screen è l’immagine di avvio (boot) che compare sullo schermo quando accendi la radio. Puoi accedere a questa sezione cliccando su Splash Screen nella barra di intestazione.',
          'L’app offre immagini di avvio pronte online (caricate a 800×480) che puoi scaricare direttamente oppure personalizzare tramite l’Editor Splash Screen integrato. Nell’editor è consentito inserire solo testo personalizzato (ad esempio il tuo nome o un identificativo proprietario): non è supportato il caricamento di loghi o firme grafiche.'
        ],
        procedures: [
          {
            heading: 'Scaricare direttamente uno Splash Screen senza modifiche',
            steps: [
              'Clicca su Splash Screen nella barra di intestazione.',
              'Scorri l’archivio e individua l’immagine di avvio che preferisci.',
              'Sotto la scheda dell’immagine, clicca direttamente sul pulsante della risoluzione corrispondente alla tua radio: 320x240, 480x272, 480x320 oppure 800x480.'
            ],
            expectedResult:
              'Il browser scarica immediatamente il file splash.png già ridimensionato alle dimensioni scelte (oppure nella risoluzione originale 800×480).',
            troubleshooting: [
              'Se i pulsanti risultano momentaneamente disattivati con "...", attendi il completamento del download corrente prima di avviare il successivo.'
            ]
          },
          {
            heading: 'Personalizzare il testo nell’Editor Splash Screen',
            steps: [
              'Sulla scheda dell’immagine scelta nella pagina Splash Screen, clicca su PERSONALIZZA / EDITA.',
              'Attendi che scompaia l’avviso Caricamento dell’immagine... e appaia l’anteprima 800×480 a sinistra.',
              'Nel pannello destro sotto Impostazioni Testo, scrivi il testo desiderato al posto di Booting EdgeTX....',
              'Scegli Tipo di Font (Arial, Times New Roman o Anton) e regola Dimensione Testo tra 16px e 100px.',
              'Attiva o disattiva le caselle Corsivo (Italic), Shadow (ombra) e Outline (contorno). Quando Shadow o Outline sono attive, puoi regolare i rispettivi cursori Blur (1–20px) e Width (1–15px).',
              'Regola i cursori X (0–800px) e Y (0–480px) per posizionare il testo sull’immagine.',
              'Nella sezione Sistema Colori, imposta in modo indipendente i tre colori: Fill (riempimento del testo), Shadow (ombra) e Outline (contorno).',
              'In basso a destra, clicca sul pulsante della risoluzione desiderata (320x240, 480x272, 480x320 o 800x480) per esportare e chiudere l’editor, oppure su CANCEL per uscire senza esportare.'
            ],
            expectedResult:
              'L’immagine con il testo personalizzato viene scaricata come file splash.png nella risoluzione scelta e l’editor si chiude.',
            troubleshooting: [
              'Se i pulsanti di esportazione nell’editor non sono cliccabili, controlla che l’immagine di origine abbia finito di caricarsi; se compare Impossibile caricare l’immagine di origine., chiudi con CANCEL e riprova con un’altra connessione o immagine.',
              'Se il testo viene tagliato vicino ai bordi, riduci Dimensione Testo o riporta X vicino a 400 e Y vicino a 240.'
            ]
          }
        ]
      },
      {
        id: 'radio-installation',
        title: '8. Installazione sulla radio: tema e Splash Screen',
        summary:
          'Dove copiare i file sulla MicroSD della radio e quali menu aprire su EdgeTX per attivare tema e schermata di avvio.',
        paragraphs: [
          'Esportare un tema o uno Splash Screen dall’app crea i file sul tuo computer o telefono, ma non li installa automaticamente sulla radio. Segui le due procedure distinte qui sotto in base al tipo di file che hai esportato.'
        ],
        procedures: [
          {
            heading: 'Installare e attivare un tema (.zip)',
            steps: [
              'Estrai il contenuto dell’archivio ZIP esportato in una cartella sul tuo computer.',
              'Collega la radio al computer in modalità memoria USB (oppure inserisci la scheda MicroSD della radio nel lettore del PC).',
              'Apri la memoria della MicroSD ed entra nella cartella /THEMES (creala nella directory principale della MicroSD se non esiste).',
              'Dentro /THEMES, crea una nuova cartella con il nome del tuo tema (ad esempio /THEMES/MioPrimoTema).',
              'Copia dentro questa nuova cartella tutti i file estratti dallo ZIP (theme.yml, il file sfondo PNG, screenshot1.png, screenshot2.png, screenshot3.png e logo.png).',
              'Scollega in modo sicuro la radio dal PC, accendila e premi il tasto SYS (System), poi entra in Themes.',
              'Seleziona il tuo tema dall’elenco e attivalo.'
            ],
            expectedResult:
              'Il menu Themes della radio mostra nome, autore, info e anteprime del tema, e applicandolo l’interfaccia di EdgeTX adotta immediatamente i tuoi colori e il tuo sfondo.',
            troubleshooting: [
              'Non copiare il file .zip così com’è dentro /THEMES: EdgeTX legge solo i file estratti dentro la sottocartella del tema.',
              'Non mettere i file direttamente dentro /THEMES senza una sottocartella dedicata, altrimenti il tema non verrà riconosciuto correttamente.',
              'Se lo sfondo non compare sulla radio, verifica di aver esportato con la risoluzione esatta del modello di radio (ad esempio background.png per TX16S MK3 a 800×480, oppure background_480x272.png per radio 480×272).'
            ]
          },
          {
            heading: 'Installare uno Splash Screen (splash.png)',
            steps: [
              'Collega la radio al computer in modalità memoria USB o accedi alla MicroSD della radio.',
              'Apri la cartella /IMAGES nella memoria della radio.',
              'Copia al suo interno il file scaricato assicurandoti che il nome esatto sia splash.png.',
              'Scollega in modo sicuro la radio e riavviala.'
            ],
            expectedResult:
              'All’accensione successiva, la radio mostra la nuova schermata di avvio personalizzata.',
            troubleshooting: [
              'Se hai scaricato più file e il browser ha aggiunto un suffisso come splash (1).png, rinomina il file esattamente in splash.png prima di copiarlo in /IMAGES.',
              'Se l’immagine appare deformata o tagliata, riscarica o riesporta lo splash screen scegliendo la risoluzione corretta per la tua radio (320x240, 480x272, 480x320 o 800x480).'
            ]
          }
        ]
      },
      {
        id: 'support-resources',
        title: '9. Supporto, link esterni e risorse utili',
        summary:
          'Contatti dello sviluppatore, donazioni facoltative e collegamenti esterni presenti nell’applicazione.',
        paragraphs: [
          'Il progetto è sviluppato da Giancarlo Monastero ed è gratuito. Nella colonna laterale (o in fondo su mobile), il riquadro Supporto contiene l’indirizzo email di contatto giancarlomonastero@gmail.com (presente anche nel piè di pagina dell’app) e il pulsante Sostieni con PayPal per eventuali donazioni facoltative.',
          'Nella barra superiore sono inoltre presenti i collegamenti diretti a Sito Ufficiale EdgeTX (edgetx.org) e SkyRaccoon (skyraccoon.com) per documentarsi su EdgeTX o consultare risorse esterne della community.'
        ]
      }
    ]
  },
  en: {
    pageTitle: 'EdgeTX Theme Designer v.2.1 User Guide',
    pageSubtitle:
      'Step-by-step instructions to create, edit, export, and install custom color themes and boot Splash Screens for EdgeTX color-screen radios.',
    searchLabel: 'Search the guide',
    searchPlaceholder: 'Search the guide',
    clearSearch: 'Clear search',
    noResults: 'No results found',
    resultsHeading: 'Search results',
    tocHeading: 'Guide contents',
    expectedResultLabel: 'Expected result',
    troubleshootingLabel: 'Common problems and solutions',
    notesLabel: 'Important notes',
    closingHeading: 'Project note',
    closingNote:
      'EdgeTX Theme Designer is an actively evolving project. It follows EdgeTX development and is updated to keep pace with new system releases and the features they introduce. This guide will also be updated as the app evolves.',
    sections: [
      {
        id: 'quick-start',
        title: '1. Quick Start: Your First Theme from Scratch',
        summary:
          'Complete walkthrough from opening the app for the first time to exporting your first ready-to-use theme ZIP package.',
        paragraphs: [
          'An EdgeTX theme is a set of files that defines the radio interface colors (stored in a text file called theme.yml), an optional background image, and preview screenshots shown inside the radio menu. Colors in the editor use hexadecimal (HEX) format: a # symbol followed by six letters or digits (for example #105C98).',
          'When you open the app without a saved session, the main Designer opens in English. Your work is saved automatically in your browser local storage while you edit, but you must export a ZIP package to install the theme on your radio.'
        ],
        procedures: [
          {
            heading: 'Create and export your first theme in 8 steps',
            steps: [
              'Choose your language: in the top-right header, click the British flag (English) or Italian flag (Italiano). The interface and guide update immediately.',
              'Make sure you are on the main editor view by clicking Designer in the top bar (on mobile, open the top-right menu first).',
              'Edit a color using the Preview: click the blue top bar inside the simulated radio screen. The COLOR INSPECTION AND EDIT panel updates to show the secondary1 variable, its color picker, and its HEX code.',
              'Pick a new color by clicking the colored square or typing a valid code into the HEX field (for example #1E3A8A). The Preview updates live.',
              'Switch between screenshot1, screenshot2, and screenshot3 below the Preview to inspect additional screens and repeat the process on bars, buttons, borders, or selection highlights.',
              'In the Asset Customization panel, keep the default background, click GALLERY under Screen Background (PNG) to choose a free online background, or click REMOVE if you want a solid background controlled by secondary3.',
              'Go to the Project Setup panel: fill in Theme Name (for example My First Theme), Author, and Info. Then choose your radio screen size under Target Resolution & Compatible Radios (for example 480×272 or 800×480).',
              'Click Export Theme, wait a few seconds while the progress bar captures the three screenshots, and confirm the completion alert. Your browser downloads the theme ZIP package.'
            ],
            expectedResult:
              'You get a ZIP file named my_first_theme_<resolution>.zip containing theme.yml, the resized background PNG, screenshot1.png, screenshot2.png, screenshot3.png, and logo.png.',
            troubleshooting: [
              'If the HEX field rejects a character, make sure it starts with # and uses only digits 0–9 and letters A–F (up to 6 characters after #).',
              'If your browser blocks the download during export, allow automatic file downloads for the site and click Export Theme again.'
            ]
          }
        ]
      },
      {
        id: 'interface-language',
        title: '2. Interface Overview and Language Selection',
        summary:
          'How to navigate the top bar, desktop and mobile menus, and switch between English and Italian.',
        paragraphs: [
          'The top header of EdgeTX Theme Designer v.2.1 includes the language switcher (Italian and British circular flags) and the navigation items: Designer (Editor in Italian), Gallery, Splash Screen, Help (Guida in Italian), Official EdgeTX Site, and SkyRaccoon. The last two links open external websites in a new browser tab.',
          'On desktop screens, Designer places COLOR INSPECTION AND EDIT, Project Setup, and Support on the left, and Preview with Asset Customization on the right. On mobile screens, the header links collapse into the top-right menu button and the panels stack vertically in task order for easier touch editing.'
        ],
        procedures: [
          {
            heading: 'Switch language at any time',
            steps: [
              'Locate the two circular flag buttons in the top header.',
              'Click the British flag (English) for English or the Italian flag (Italiano) for Italian.'
            ],
            expectedResult:
              'All menus, button labels, color descriptions, Gallery, Splash Screen, and the entire Help guide update immediately without reloading the page. Your language preference is saved in the browser session.',
            troubleshooting: [
              'If the app starts in English on a fresh browser, that is the default setting when no local session exists yet: click your preferred flag once and it will be remembered.',
              'Using Clear Site Cache resets the saved language back to English.'
            ]
          }
        ]
      },
      {
        id: 'preview-color-inspection',
        title: '3. Interactive Preview and Color Variable Editing',
        summary:
          'How to switch between screenshot1, screenshot2, and screenshot3 and inspect or edit every theme color variable.',
        paragraphs: [
          'EdgeTX uses named color variables (such as PRIMARY1, FOCUS, WARNING) to style text, bars, buttons, and alerts across the radio. The Preview simulates three key EdgeTX screens at 800×480 proportions.',
          'screenshot1 shows the main screen with top bar (date, live clock, battery, audio/signal bars), a 10-row CH1–CH10 channel table, the model label and model image area, and vertical/horizontal sliders. screenshot2 shows the MIXES screen with top submenu icons and CH1–CH6 mixer rows. screenshot3 shows the warning icon, Quick Menu panel (Manage Models, Channel Monitor, Model Setting, Radio Setting, UI Setup), the MODE edit field, the on-screen keyboard, two clickable toggle switches, and four state buttons (Active, SECONDARY 2, Edit, Focus).'
        ],
        procedures: [
          {
            heading: 'Inspect and change a color from the Preview',
            steps: [
              'Below the Preview, select screenshot1, screenshot2, or screenshot3.',
              'Click or tap directly on any UI element in the Preview (such as a mixer row, keyboard key, warning triangle, or Quick Menu item).',
              'Check the COLOR INSPECTION AND EDIT panel: it displays the variable key (for example primary1, focus, edit, active, warning, qm_bg, qm_fg) and explains what it controls in EdgeTX.',
              'Click the colored square to open the system color picker, or edit the value directly in the HEX input box.',
              'In screenshot3, you can also click the inner circle/track area of the two rounded toggle switches to toggle their focus border between focus and secondary2 while inspecting colors.'
            ],
            expectedResult:
              'The Preview updates immediately across every element linked to the variable you edited.',
            troubleshooting: [
              'If clicking selects the outer background (secondary3) instead of a thin border or text label, zoom in or click directly on the text or border stroke.',
              'Note on exported variables: theme.yml always exports 13 variables (PRIMARY1, PRIMARY2, PRIMARY3, SECONDARY1, SECONDARY2, SECONDARY3, FOCUS, EDIT, ACTIVE, WARNING, DISABLED, QM_BG, QM_FG). The current preview does not include a clickable sample element mapped to DISABLED, so it keeps its default value (#888C88) or any value imported from an existing .yml file.'
            ]
          }
        ],
        notes: [
          'Quick reference of core variables: primary1 controls main static text and divider lines; primary2 controls bar/header backgrounds and standard keys; primary3 controls menu icons and top signal bars; secondary1 controls dynamic values, top bars, and channel indicators; secondary2 controls secondary labels and borders; secondary3 controls the general screen background; focus is the selection cursor; edit is an active edited field; active is the ON state; warning is alarms and hazard icons; disabled is unavailable items; qm_bg and qm_fg control Quick Menu background and foreground.'
        ]
      },
      {
        id: 'assets-gallery',
        title: '4. Asset Customization and HD Background Gallery',
        summary:
          'How to configure the model label, model PNG, and screen background, or pick a wallpaper from the online Gallery.',
        paragraphs: [
          'The Asset Customization panel controls three visual elements in the Preview: Model Label, Model Image (PNG), and Screen Background (PNG).',
          'Important distinction: Model Label and Model Image (PNG) are used solely to generate the three preview images inside the exported ZIP (screenshot1.png, screenshot2.png, screenshot3.png, and logo.png). Only the Screen Background image is exported as the theme background file.'
        ],
        procedures: [
          {
            heading: 'Customize the model label and model PNG (for screenshots only)',
            steps: [
              'In Asset Customization, type a name into Model Label (it is automatically converted to uppercase) to display it above the model area in screenshot1.',
              'Under Model Image (PNG) (recommended MAX 300x280px), click UPLOAD and choose a PNG image from your device.',
              'Click REMOVE next to UPLOAD to restore the default model placeholder.'
            ],
            expectedResult:
              'The label and model graphic appear immediately on the right side of screenshot1 and will appear in the exported screenshot images.',
            troubleshooting: [
              'Seeing the dashed No Model Image box on first load is normal when no custom PNG has been uploaded yet: use UPLOAD to load your own transparent PNG.',
              'Make sure the selected file is a valid PNG image.'
            ]
          },
          {
            heading: 'Upload a background, pick from Gallery, or remove it',
            steps: [
              'To use an image from your device, click UPLOAD under Screen Background (PNG) (recommended MAX 800x480px, PNG format).',
              'Alternatively, click GALLERY under Screen Background (PNG) or click Gallery in the top header to open HD Background Gallery (an online archive of free 800x480 wallpapers).',
              'Inside HD Background Gallery, click an image thumbnail or Use as background beneath it to apply it directly and return to Designer. You can also click Download to open and save the original file in a new tab.',
              'If you prefer no background image, click REMOVE under Screen Background (PNG) inside Asset Customization.'
            ],
            expectedResult:
              'When a background image is active, it displays behind all three Preview screens and is resized to your selected target resolution on export. When removed, the exported background PNG is filled with the solid secondary3 color.',
            troubleshooting: [
              'If you see Could not load gallery from Google Drive., check your internet connection and ensure browser extensions are not blocking requests to googleapis.com.',
              'For best sharpness on RadioMaster TX16S MK3 (800×480), creating or selecting an 800×480 background is recommended.'
            ]
          }
        ]
      },
      {
        id: 'project-setup-save-import',
        title: '5. Project Setup, Importing .yml, and Saving Work',
        summary:
          'Understanding automatic browser saving versus file export, setting metadata and target resolution, and importing existing .yml themes.',
        paragraphs: [
          'Project Setup lets you enter Theme Name, Author, and Info (written into the summary block of theme.yml), pick your radio screen resolution, import an existing .yml file, export the final ZIP package, or reset the site cache.',
          'Saving work vs Exporting: the app automatically saves your active session in your browser localStorage (colors, Theme Name, Author, Info, model image, background image, Model Label, and language), so reloading or closing the tab keeps your work on that same browser and device. However, the selected Target Resolution is NOT saved in localStorage and resets to 480×272 on reload. Always export your theme ZIP when you want a permanent backup or a file ready for your radio.'
        ],
        procedures: [
          {
            heading: 'Configure metadata and target resolution',
            steps: [
              'In Project Setup, fill in Theme Name, Author, and Info.',
              'Under Target Resolution & Compatible Radios, select the option that matches your radio:',
              'Choose 320×240 for Radiomaster GX10 Max.',
              'Choose 480×272 (default) for RadioMaster TX16S MK1/MK2, Eachine TX16S, Jumper T16/T18/T15, FrSky Horus X10/X10S, FlySky PL18/PL18EV/PL18U, HelloRadioSky V16, or FatFish F16.',
              'Choose 480×320 for Radiomaster TX15/GX15, FlySky ST16, or Jumper T15-pro/T22.',
              'Choose 800×480 for RadioMaster TX16S MK3.'
            ],
            expectedResult:
              'The selected resolution card is highlighted and determines both the pixel size and filename of the background PNG inside the exported ZIP.',
            troubleshooting: [
              'After refreshing the page, always re-check Target Resolution & Compatible Radios before clicking Export Theme, because it defaults back to 480×272.',
              'The app is optimized for EdgeTX v2.8+ (EdgeTX v2.8+); verify your radio display resolution before exporting if you use another model.'
            ]
          },
          {
            heading: 'Import an existing .yml theme',
            steps: [
              'In Project Setup, click Import .yml.',
              'Choose an existing EdgeTX .yml theme file from your device (supports 0xRRGGBB, #RRGGBB, and RRGGBB hex colors as well as optional color_theme_ key prefixes).'
            ],
            expectedResult:
              'Theme Name, Author, Info, and all recognized color values load immediately into the Preview and Editor.',
            troubleshooting: [
              'If you see Error loading the .yml file., confirm that you selected a plain .yml text file and not an entire .zip archive (extract theme.yml from the ZIP first).',
              'Importing a .yml file restores colors and metadata only; if the theme uses a custom wallpaper, load it separately in Asset Customization.'
            ]
          },
          {
            heading: 'Reset your workspace with Clear Site Cache',
            steps: [
              'At the top right of Project Setup, click Clear Site Cache.',
              'Confirm the dialog only if you want to erase all unsaved local session data.'
            ],
            expectedResult:
              'Browser localStorage for the designer is cleared and the page reloads with initial colors, empty metadata, default assets, and English language.',
            troubleshooting: [
              'Always click Export Theme first if you want to keep a copy of your current work before clearing the cache.'
            ]
          }
        ]
      },
      {
        id: 'export-theme',
        title: '6. Exporting the Theme Package (ZIP)',
        summary:
          'How to build the final theme ZIP archive and which files it generates for each target resolution.',
        paragraphs: [
          'Exporting packages your theme.yml file, the background PNG scaled to your chosen target resolution, and automatically captured preview screenshots into a single ZIP file.',
          'Background filenames generated by resolution: 320×240 outputs background_320x240.png; 480×272 outputs background_480x272.png; 480×320 outputs background_480x320.png; 800×480 outputs background.png. Preview images screenshot1.png, screenshot2.png, and screenshot3.png are exported at 418×237 pixels, and logo.png at 225×128 pixels.'
        ],
        procedures: [
          {
            heading: 'Export your theme as a ZIP package',
            steps: [
              'Confirm in Project Setup that Theme Name is set and the right option is selected under Target Resolution & Compatible Radios.',
              'Click Export Theme. The button changes to Exporting... and a progress bar appears across the top of the screen.',
              'Wait without switching tabs while the app cycles through all three Preview screens (Generating Screenshot 1/3, 2/3, 3/3) and compresses the archive.',
              'When Package creation finished! appears, click OK and open your Downloads folder.'
            ],
            expectedResult:
              'A ZIP archive named <theme_name>_<resolution>.zip is downloaded (spaces become _; if Theme Name is blank, the file is named theme_<resolution>.zip). It contains theme.yml, your resolution-specific background PNG, screenshot1.png, screenshot2.png, screenshot3.png, and logo.png.',
            troubleshooting: [
              'Keep the browser tab active and visible during export so html2canvas captures all three screenshots cleanly.',
              'If An error occurred during package generation. appears, try re-uploading a local PNG background or model image and export again.'
            ]
          }
        ]
      },
      {
        id: 'splash-screen',
        title: '7. Creating and Exporting a Splash Screen',
        summary:
          'How to download a ready boot screen or add custom text, fonts, colors, and effects to export splash.png.',
        paragraphs: [
          'A Splash Screen is the startup (boot) image displayed when you power on your radio. Open this section by clicking Splash Screen in the top header.',
          'You can download ready-made boot images directly in your radio resolution, or open the built-in Splash Screen Editor to add personal identification text. Only custom text is supported in the Splash Screen Editor: uploading custom logos or graphic signatures is not supported.'
        ],
        procedures: [
          {
            heading: 'Download a Splash Screen directly',
            steps: [
              'Click Splash Screen in the top navigation bar.',
              'Browse the boot images and find the one you want.',
              'Click the resolution button under that card matching your radio: 320x240, 480x272, 480x320, or 800x480.'
            ],
            expectedResult:
              'Your browser downloads splash.png resized to the selected resolution (or original 800×480 size).',
            troubleshooting: [
              'If the buttons briefly show "...", wait for the active download to finish before clicking another resolution.'
            ]
          },
          {
            heading: 'Add custom text in Splash Screen Editor',
            steps: [
              'Click CUSTOMIZE / EDIT on any image card on the Splash Screen page.',
              'Wait for Loading source image... to finish so the 800×480 canvas appears on the left.',
              'Under Text Settings on the right, replace Booting EdgeTX... with your custom text.',
              'Select Font Family (Arial, Times New Roman, or Anton) and adjust Text Size between 16px and 100px.',
              'Toggle Italic, Shadow, and Outline as desired. When Shadow or Outline are enabled, use their Blur (1–20px) and Width (1–15px) sliders.',
              'Move the text using the X (0–800px) and Y (0–480px) sliders.',
              'Under Color System, pick independent colors for Fill, Shadow, and Outline.',
              'At the bottom right, click 320x240, 480x272, 480x320, or 800x480 to export splash.png and close the editor, or click CANCEL to discard changes.'
            ],
            expectedResult:
              'Your customized boot image downloads as splash.png in the selected resolution and the editor modal closes.',
            troubleshooting: [
              'If export buttons are disabled, wait until the background image finishes loading; if Could not load background image. appears, click CANCEL and check your connection.',
              'If text is clipped near screen edges, lower Text Size or move X closer to 400 and Y closer to 240.'
            ]
          }
        ]
      },
      {
        id: 'radio-installation',
        title: '8. Installing on the Radio: Theme and Splash Screen',
        summary:
          'Exact MicroSD card folders and EdgeTX menu steps to install and activate your theme or boot screen.',
        paragraphs: [
          'Exporting files from the web app saves them to your computer or mobile device; you then copy them onto your radio MicroSD card into separate folders depending on whether you exported a theme or a Splash Screen.'
        ],
        procedures: [
          {
            heading: 'Install and activate a theme (.zip)',
            steps: [
              'Extract the exported ZIP archive into a folder on your computer.',
              'Connect your radio to your computer in USB Storage Mode (or insert the radio MicroSD card into a card reader).',
              'Open the MicroSD card and navigate to /THEMES (create /THEMES in the root directory if needed).',
              'Inside /THEMES, create a subfolder named after your theme (for example /THEMES/MyFirstTheme).',
              'Copy all extracted files from the ZIP into that subfolder (theme.yml, the background PNG, screenshot1.png, screenshot2.png, screenshot3.png, and logo.png).',
              'Safely eject the radio, power it on, press SYS (System), and open Themes.',
              'Select your theme from the list to activate it.'
            ],
            expectedResult:
              'Your theme appears in EdgeTX SYS/Themes with its name, author, info, and preview screenshots, and activating it applies all custom colors and the background.',
            troubleshooting: [
              'Do not leave the theme compressed as a .zip file inside /THEMES: EdgeTX requires the extracted files inside a dedicated theme folder.',
              'Do not place theme.yml directly inside /THEMES without its own subfolder.',
              'If the background image does not appear on the radio, confirm you exported using your radio exact resolution (for example background.png for TX16S MK3 800×480, or background_480x272.png for 480×272 radios).'
            ]
          },
          {
            heading: 'Install a Splash Screen (splash.png)',
            steps: [
              'Connect your radio in USB Storage Mode or insert its MicroSD card into your computer.',
              'Open the /IMAGES folder on the radio storage.',
              'Copy the exported file into /IMAGES and make sure the exact filename is splash.png.',
              'Safely eject and reboot the radio.'
            ],
            expectedResult:
              'On next power-on, the radio displays your new custom boot image.',
            troubleshooting: [
              'If your browser renamed duplicate downloads to splash (1).png, rename the file back to splash.png before copying it to /IMAGES.',
              'If the image looks stretched or cropped, re-export it using the exact resolution button for your radio (320x240, 480x272, 480x320, or 800x480).'
            ]
          }
        ]
      },
      {
        id: 'support-resources',
        title: '9. Support, External Links, and Useful Resources',
        summary:
          'Developer contact details, optional donations, and external links available in the app.',
        paragraphs: [
          'EdgeTX Theme Designer is developed by Giancarlo Monastero and is free to use. In the Support panel (left column on desktop or bottom on mobile), you can email giancarlomonastero@gmail.com (also linked in the footer) or use Sostieni con PayPal for optional donations.',
          'The top navigation bar also includes direct external links to Official EdgeTX Site (edgetx.org) and SkyRaccoon (skyraccoon.com).'
        ]
      }
    ]
  }
};

function normalizeForSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function getSectionPlainText(section: GuideSection): string {
  const parts: string[] = [];
  parts.push(section.summary);
  if (section.paragraphs) {
    parts.push(...section.paragraphs);
  }
  if (section.procedures) {
    for (const proc of section.procedures) {
      parts.push(proc.heading);
      parts.push(...proc.steps);
      parts.push(proc.expectedResult);
      parts.push(...proc.troubleshooting);
    }
  }
  if (section.notes) {
    parts.push(...section.notes);
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

function findNormalizedMatchIndex(original: string, normalizedQuery: string): number {
  if (!normalizedQuery) return -1;
  // Build mapping from normalized character index back to original string index
  let normalized = '';
  const origIndices: number[] = [];
  let lastWasSpace = true;

  for (let i = 0; i < original.length; i++) {
    const decomposed = original[i].normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    for (let j = 0; j < decomposed.length; j++) {
      const ch = decomposed[j];
      const isSpace = /\s/.test(ch);
      if (isSpace) {
        if (!lastWasSpace) {
          normalized += ' ';
          origIndices.push(i);
          lastWasSpace = true;
        }
      } else {
        normalized += ch.toLowerCase();
        origIndices.push(i);
        lastWasSpace = false;
      }
    }
  }

  const normMatchIdx = normalized.indexOf(normalizedQuery);
  if (normMatchIdx === -1 || normMatchIdx >= origIndices.length) return -1;
  return origIndices[normMatchIdx];
}

function buildExcerpt(section: GuideSection, normalizedQuery: string): string {
  const plainText = getSectionPlainText(section);
  const matchInBody = findNormalizedMatchIndex(plainText, normalizedQuery);
  if (matchInBody === -1) {
    return section.summary.length > 160 ? `${section.summary.slice(0, 157)}...` : section.summary;
  }

  const windowBefore = 45;
  const windowTotal = 160;
  let start = Math.max(0, matchInBody - windowBefore);
  if (start > 0) {
    const nextSpace = plainText.indexOf(' ', start);
    if (nextSpace !== -1 && nextSpace < matchInBody) {
      start = nextSpace + 1;
    }
  }
  let end = Math.min(plainText.length, start + windowTotal);
  if (end < plainText.length) {
    const lastSpace = plainText.lastIndexOf(' ', end);
    if (lastSpace > start + 60) {
      end = lastSpace;
    }
  }

  const prefix = start > 0 ? '...' : '';
  const suffix = end < plainText.length ? '...' : '';
  return `${prefix}${plainText.slice(start, end).trim()}${suffix}`;
}

const GuidePage: React.FC<GuidePageProps> = ({ lang }) => {
  const activeLang: Lang = lang === 'it' || lang === 'en' ? lang : 'en';
  const copy = GUIDE_CONTENT[activeLang];

  const [searchQuery, setSearchQuery] = useState('');
  const [activeSectionId, setActiveSectionId] = useState<string>(copy.sections[0].id);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = useMemo(() => normalizeForSearch(searchQuery), [searchQuery]);

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return copy.sections
      .filter((section) => {
        const titleMatch = normalizeForSearch(section.title).includes(normalizedQuery);
        if (titleMatch) return true;
        const bodyMatch = normalizeForSearch(getSectionPlainText(section)).includes(normalizedQuery);
        return bodyMatch;
      })
      .map((section) => ({
        id: section.id,
        title: section.title,
        excerpt: buildExcerpt(section, normalizedQuery)
      }));
  }, [copy, normalizedQuery]);

  const handleClearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  const handleNavigateToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const sectionEl = document.getElementById(`guide-section-${sectionId}`);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const headingEl = document.getElementById(`guide-heading-${sectionId}`);
    if (headingEl) {
      headingEl.focus({ preventScroll: true });
    }
  };

  return (
    <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-slate-900 rounded-xl p-5 md:p-8 shadow-2xl border border-slate-800 space-y-6">
        {/* Header */}
        <header className="border-b border-slate-800 pb-4">
          <h2 className="text-base font-bold text-white leading-snug">{copy.pageTitle}</h2>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">{copy.pageSubtitle}</p>
        </header>

        {/* Search */}
        <section aria-label={copy.searchLabel} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
          <label htmlFor="guide-search-input" className="block text-sm font-bold text-white">
            {copy.searchLabel}
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              ref={searchInputRef}
              id="guide-search-input"
              type="text"
              role="searchbox"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && searchQuery) {
                  e.preventDefault();
                  handleClearSearch();
                }
              }}
              placeholder={copy.searchPlaceholder}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={handleClearSearch}
              disabled={searchQuery.length === 0}
              className="bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-bold px-4 py-2 rounded-lg border border-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shrink-0"
            >
              {copy.clearSearch}
            </button>
          </div>

          {normalizedQuery.length > 0 && (
            <div className="pt-2 border-t border-slate-800 space-y-2" aria-live="polite">
              {searchResults.length === 0 ? (
                <p className="text-sm text-slate-400">{copy.noResults}</p>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm font-bold text-slate-200">{copy.resultsHeading}</p>
                  <ul className="space-y-2">
                    {searchResults.map((result) => (
                      <li key={result.id}>
                        <button
                          type="button"
                          onClick={() => handleNavigateToSection(result.id)}
                          className="w-full text-left bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-blue-500 rounded-lg p-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                          <span className="block text-sm font-bold text-blue-400">{result.title}</span>
                          <span className="block text-sm text-slate-300 mt-1 leading-relaxed">{result.excerpt}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Table of contents */}
        <nav aria-label={copy.tocHeading} className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2">
          <h3 className="text-base font-bold text-white">{copy.tocHeading}</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
            {copy.sections.map((section) => {
              const isSelected = activeSectionId === section.id;
              return (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigateToSection(section.id)}
                    aria-current={isSelected ? 'location' : undefined}
                    className={`w-full text-left text-sm py-1.5 px-2.5 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isSelected
                        ? 'text-white font-bold bg-slate-800 border border-blue-500'
                        : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    {section.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Guide Sections */}
        <div className="space-y-6">
          {copy.sections.map((section) => {
            const isSelected = activeSectionId === section.id;
            return (
              <section
                key={section.id}
                id={`guide-section-${section.id}`}
                aria-labelledby={`guide-heading-${section.id}`}
                className={`rounded-xl p-5 border transition-colors space-y-4 scroll-mt-6 ${
                  isSelected
                    ? 'bg-slate-950 border-blue-500'
                    : 'bg-slate-950/60 border-slate-800'
                }`}
              >
                <h3
                  id={`guide-heading-${section.id}`}
                  tabIndex={-1}
                  className="text-base font-bold text-white focus:outline-none"
                >
                  {section.title}
                </h3>

                <p className="text-sm text-slate-200 leading-relaxed">{section.summary}</p>

                {section.paragraphs &&
                  section.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-sm text-slate-300 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}

                {section.procedures &&
                  section.procedures.map((procedure, procIndex) => (
                    <div key={procIndex} className="space-y-3 pt-2 border-t border-slate-800/80">
                      <h4 className="text-sm font-bold text-white">{procedure.heading}</h4>

                      <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-200 leading-relaxed">
                        {procedure.steps.map((step, sIndex) => (
                          <li key={sIndex}>{step}</li>
                        ))}
                      </ol>

                      <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-100">{copy.expectedResultLabel}</p>
                        <p className="text-sm text-slate-300 leading-relaxed">{procedure.expectedResult}</p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-100">{copy.troubleshootingLabel}</p>
                        <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-300 leading-relaxed">
                          {procedure.troubleshooting.map((item, tIndex) => (
                            <li key={tIndex}>{item}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  ))}

                {section.notes && section.notes.length > 0 && (
                  <div className="space-y-1 pt-2 border-t border-slate-800/80">
                    <p className="text-sm font-bold text-slate-100">{copy.notesLabel}</p>
                    {section.notes.map((note, nIndex) => (
                      <p key={nIndex} className="text-sm text-slate-300 leading-relaxed">
                        {note}
                      </p>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Closing Project Note */}
        <footer className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
          <h3 className="text-base font-bold text-white">{copy.closingHeading}</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{copy.closingNote}</p>
        </footer>
      </div>
    </main>
  );
};

export default GuidePage;
