<p align="center"><img src="assets/banner.svg" alt="Genga. Da un’idea alla tua scena anime." width="100%"></p>

# Genga

**[In English](README.md)**

Una skill che ti porta da un’idea a una scena anime finita, con personaggi tuoi. Tu fai la regia.
Il tuo assistente AI prepara il resto: storia, personaggi, luogo, storyboard, il prompt secondo per
secondo, la bozza, la revisione, il video finale e il suono.

*I genga (原画) sono i disegni chiave di un anime: i pochi che decidono tutti gli altri.*

## Cosa ti serve

- Un assistente AI: Claude, ChatGPT, Cursor o un altro che legge i file.
- Un account [Higgsfield](https://higgsfield.ai) con dei crediti. Il video lo disegna lì Kling 4.5.

Puoi collegare Higgsfield all’assistente, oppure premere tu i pulsanti sul loro sito. La skill
funziona in tutti e due i modi.

## Come si inizia

**ChatGPT, Claude e quasi tutti gli altri:** scarica
[genga-one-file.md](dist/genga-one-file.md), allegalo a una chat nuova e scrivi:
*usa questo per fare il mio anime*.

**App di Claude:** aggiungi [genga.zip](dist/genga.zip) alle tue skill, dalle impostazioni.

**Claude Code:**

```bash
git clone https://github.com/effe-exe/genga
mkdir -p ~/.claude/skills && cp -r genga/skills/genga ~/.claude/skills/
```

Poi scrivi `/genga` e racconta la tua idea.

Il testo della skill è in inglese, ma tu puoi scrivere in italiano: ti risponde in italiano.

## Cosa succede

| | Cosa ottieni | Costo |
|---|---|---|
| 1 | Un’idea con qualcosa in gioco | niente |
| 2-3 | Personaggi e luogo, confrontati con quelli famosi | niente |
| 4 | Da due a quattro immagini che fissano lo stile | crediti, dopo il tuo sì |
| 5-6 | Storyboard e prompt del video, controllato | niente |
| 7-8 | Una bozza a 480p e la lista sincera dei difetti | crediti, dopo il tuo sì |
| 9 | Il video finale a 1080p | crediti, dopo il tuo sì |
| 10-11 | Il suono, la copertina e quanto hai speso davvero | dipende dai suoni |

**Non spende mai senza chiedere.** Prima di ogni passo a pagamento vedi il prezzo e quanto ti
resta. È un’istruzione data all’assistente, non un lucchetto: per stare sicuro, lascia attive le
conferme del tuo assistente per Higgsfield.

Il 24 dicembre 2026, 15 secondi con tre immagini costavano circa 60 crediti: 5 per le
immagini, 15 per la bozza e circa 40 per il finale. Ogni bozza in più ne aggiunge 15.

## Un esempio

[La cava](examples/la-cava) è la scena da cui è nata: due bestie, due padroni e un cucciolo in
gabbia, con immagini, prompt, la bozza che abbiamo buttato e i costi veri (in inglese).

<a href="examples/la-cava"><img src="examples/la-cava/final-1-gramigna.jpg" alt="Una bestia a sei zampe con placche bianche spacca il pavimento" width="32%"> <img src="examples/la-cava/after-punch.jpg" alt="Una donna colpisce con il pugno incatenato un uomo calvo, una chiave vola in alto" width="32%"> <img src="examples/la-cava/final-3-bite.jpg" alt="La bestia morde il collo di un uccello nero con un occhio viola" width="32%"></a>

## Cosa non fa

- Non copia personaggi, creature o stili di altri. Ti aiuta a capire cosa ti piace di loro e a
  costruire qualcosa di tuo.
- Non promette una ripresa perfetta. I modelli video aggiungono ancora zampe e dimenticano le ferite.
  La bozza serve a questo.

## Crediti e licenza

Creata da Federico Vietti ([effe.exe](https://effedotexe.com)), scritta con Claude. Usa gli strumenti di
Higgsfield e Kling, ma è indipendente e non affiliata a loro. Testi e codice sono nostri. Alcuni consigli su
combattimenti, recitazione e montaggio vengono dal loro [tutorial di ITOKIRI](https://www.youtube.com/watch?v=_pCSCiFnKPg).

[CC BY 4.0](LICENSE): puoi usarla, cambiarla e condividerla, anche per lavoro, citando la fonte.
