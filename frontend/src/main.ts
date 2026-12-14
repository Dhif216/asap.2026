(function(){
  "use strict";

  function getAnchor(id: string): HTMLAnchorElement {
    var element = document.getElementById(id);
    if (!(element instanceof HTMLAnchorElement)) throw new Error("Missing link: #" + id);
    return element;
  }

  /* ================= translations ================= */
  var I18N = {
  fi: {
    title: "ASAP Autohuolto | Mekonomen-autokorjaamo Herttoniemi Helsinki",
    meta: "ASAP Autohuolto on Mekonomen-autokorjaamo Herttoniemessä, Helsingissä. Autohuollot ja korjaukset kaikille merkeille. Sahaajankatu 39. Varaa aika tai pyydä tarjous.",
    kmLocale: "fi-FI",
    status: { open:"Auki nyt — suljemme klo 17.00", closing:"Sulkeutuu tunnin päästä — suljemme klo 17.00", later:"Suljettu — avaamme tänään klo 8.00", next:"Suljettu — avaamme seuraavana arkipäivänä klo 8.00", topOpen:"Auki nyt · Ma–Pe 8.00–17.00 · Herttoniemi, Helsinki", topClosing:"Sulkeutuu tunnin päästä · Ma–Pe 8.00–17.00 · Herttoniemi, Helsinki", topClosed:"Suljettu · Ma–Pe 8.00–17.00 · Herttoniemi, Helsinki", today:"tänään" },
    resultTitle: "Huoltopyyntö",
    wa: { greet:"Hei ASAP Autohuolto! Haluaisin varata huollon.", service:"Palvelu: ", car:"Auto: ", notes:"Lisätiedot: ", subject:"Huoltovaraus " },
    dict: {
      "cookie.title":"Tietosuoja ja evästeet","cookie.text":"Tämä sivusto ei kerää henkilötietoja. Henkilötiedot, kuten nimi, puhelinnumero ja rekisterinumero, kerätään vain, kun käytät ulkoista varaus- tai tarjouslomaketta. Tallennamme vain evästeasetuksesi valinnan tällä laitteella.","cookie.accept":"Hyväksy","cookie.necessary":"Vain välttämättömät","cookie.settings":"Evästeasetukset",
      "choice.quote.t":"Pyydä tarjous","choice.quote.s":"Hinta-arvio autosi tiedoilla — ei sitoutumista","choice.book.t":"Varaa huoltoaika","choice.book.s":"Valitse palvelu ja vapaa aika verkkovarauksessa","quote.h2":"Pyydä tarjous — hinta-arvio heti","quote.go":"Pyydä tarjous — siirry tarjouslomakkeeseen","bk.h2":"Varaa huoltoaika","bk.sub":"Täytä tietosi ja toivottu päivä, niin vahvistamme huoltoajan sinulle puhelimitse tai viestillä. Voit myös varata suoraan verkossa.","bk.name":"Nimi *","bk.namePh":"Etunimi Sukunimi","bk.phone":"Puhelinnumero *","bk.date":"Toivottu päivä *","bk.notesPh":"Esim. toivon aamuaikaa, tarvitsen sijaisauton…","bk.err":"Täytä nimi, puhelinnumero, rekisterinumero, palvelu ja toivottu päivä.","bk.go":"Lähetä varauspyyntö","bk.fine":"Vahvistamme ajan aina ennen huoltoa. Kiireessä soita 040 460 8554.","bk.resultDefault":"Varauspyyntösi on koottu",
      "top.book":"⊕ Varaa huoltoaika tästä!","hero.quote":"Pyydä tarjous","band.h1":"Huolenpitoa autollesi – Laadukas vaihtoehto merkkihuollolle &gt;&gt;<br />Mekonomen Autokorjaamo Helsinki","band.sub":"ASAP Autohuolto · Herttoniemi — huollot ja korjaukset kaikille merkeille, myös sähkö- ja hybridiautoille.","band.btn1":"Varaa autosi renkaanvaihto tästä","band.btn2":"Varaa autosi huoltoaika tästä","car.prev":"Edellinen kuva","car.next":"Seuraava kuva","trio1.t":"Määräaikaishuollot","trio1.p":"Huolto aina valmistajan huolto-ohjelman mukaan — tehdastakuusi säilyy ja huoltokirja leimataan, myös sähköinen.","trio2.t":"Korjaukset","trio2.p":"Jarrut, alusta, moottori ja diagnostiikka — hinta tiedossa kirjallisena ennen työn aloitusta, ei yllätyksiä laskulla.","trio3.t":"Autosi kunto kuntoon","trio3.p":"Katsastuspalvelu, renkaanvaihto ja rengashotelli sekä ilmastointihuolto — useimmat työt valmistuvat samana päivänä.","trio.more":"Tutustu palveluihin →","trio.book":"Varaa aika →","guar.h2":"Myönnämme varaosille vähintään kolmen vuoden takuun!","g1.t":"Kaikki automerkit","g1.p":"Huollamme sekä korjaamme kaikkia automerkkejä — myös sähkö- ja hybridiautot. Mekaanikkomme yhdistävät vuosien kokemuksen moderniin tekniikkaan ja valmistajien huoltosuosituksiin.","g2.t":"Asiakaskeskeistä palvelua","g2.p":"Monipuoliset huolto- ja korjauspalvelumme perustuvat rehdisti asiakasystävälliseen ja joustavaan kokonaispalveluun — sijaisauto, rengashotelli ja hinta tiedossa ennen työtä.","g3.t":"Korkea osaaminen","g3.p":"Korjaamopäällikkömme on insinööri, jolla on yli 15 vuoden kokemus. Mekaanikkomme kouluttautuvat jatkuvasti uusimpaan tekniikkaan — siksi voimme myöntää kunnon takuun.","chain.h2":"Mekonomen on Pohjoismaiden suurin autokorjaamoketju","chain.p":"Olemme täyden palvelun autokorjaamo ja osa Pohjoismaiden suurinta korjaamoketjua Mekonomenia — yli 80 toimipistettä Suomessa. Sama tuttu Herttoniemen tiimi, nyt ketjun takuulla: 3 vuoden varaosatakuu, Mekonomen Rahoitus ja Tieturva.","rev.t":"Asiakasarvostelut","rev.score":"4,2 / 5 (81 arvostelua)","foot.hours2":"Avoinna arkisin ma–pe klo 8.00–17.00","foot.expert":"Olemme autosi huoltoasiantuntija!",
      "nav.services":"Palvelut","nav.booking":"Ajanvaraus","nav.finance":"Rahoitus","nav.about":"Meistä","nav.contact":"Yhteystiedot","nav.mobile":"Mobiilivalikko","menu.open":"Avaa valikko","menu.close":"Sulje valikko",
      "cta.book":"Varaa huolto","cta.call":"Soita 040 460 8554",
      "hero.kicker":"Mekonomen Autohuolto · Herttoniemi, Helsinki",
      "hero.h1":"Edullinen vaihtoehto <span class=\"yl\">merkkihuollolle</span> Herttoniemessä",
      "hero.lede":"Huollot ja korjaukset kaikille merkeille — myös sähkö- ja hybridiautoille. Sama tuttu Herttoniemen tiimi, nyt Pohjoismaiden suurimman korjaamoketjun takuulla.",
      "hero.cta2":"Palvelut ja hinnat","hero.rating":"4,2 · 81 Google-arvostelua","hero.chip2":"Perustettu 2019 · 3 toimipistettä",
      "hero.scroll":"Vieritä — moottori purkautuu",
      "hero.canvasAlt":"Moottori, joka purkautuu osiin vierittäessäsi sivua alaspäin",
      "cap1.t":"Tunnemme moottorisi — sisältä ja ulkoa","cap1.s":"Insinööritaustainen korjaamopäällikkö ja yli 15 vuoden kokemus jokaisessa työssä.",
      "cap2.t":"3 vuoden takuu varaosille","cap2.s":"Ja 12 kuukauden takuu työlle. Käytämme vain laadukkaita Mekonomen-varaosia.",
      "cap3.t":"Tehdastakuusi säilyy","cap3.s":"Huollot aina valmistajan huolto-ohjelman mukaan — huoltokirja leimataan, myös sähköinen.",
      "cap4.t":"Hinta tiedossa ennen työtä","cap4.s":"Kirjallinen kustannusarvio ennen aloitusta — ei yllätyksiä laskulla.",
      "book.kicker":"Ajanvaraus","book.h2":"Pyydä tarjous tai varaa huoltoaika",
      "book.p":"Valitse kumpi sopii sinulle: pyydä ensin tarjous hinta-arviolla, tai varaa suoraan huoltoaika. Kaksi erillistä lomaketta — vahvistamme ajan ja tarkan hinnan aina ennen työn aloitusta.",
      "book.b1":"Useimmat huollot valmistuvat samana päivänä","book.b2":"Sijaisauto käytössäsi huollon ajaksi","book.b3":"Tai soita ja laita WhatsApp-viesti — vastaamme nopeasti",
      "book.online":"Varaa suoraan verkossa",
      "form.h2":"Autosi tiedot","form.sub":"Syötä autosi tiedot, niin kokoamme huoltopyynnön valmiiksi. Vahvistamme ajan ja tarkan hinnan ennen työtä.",
      "form.plate":"Rekisterinumero *","form.km":"Kilometrilukema","form.service":"Mitä autosi tarvitsee? *","form.notes":"Lisätiedot (valinnainen)",
      "form.notesPh":"Esim. jarrut vinkuvat, katsastus ensi viikolla…",
      "form.err":"Täytä rekisterinumero ja valitse palvelu, niin jatketaan.",
      "form.go":"Näe arvio & jatka varaukseen","form.fine":"Tai varaa suoraan verkossa — sähköinen ajanvaraus palvelee ympäri vuorokauden.",
      "o.0":"Valitse palvelu…","o.1":"Määräaikaishuolto","o.2":"Vuosihuolto / öljynvaihto","o.3":"Jarrut ja alusta","o.4":"Katsastus ja katsastuskorjaukset","o.5":"Moottori, diagnostiikka ja vianetsintä","o.6":"Ilmastointihuolto","o.7":"Renkaanvaihto / rengashotelli","o.8":"Jakopään huolto","o.9":"Muu huolto tai korjaus",
      "btn.wa":"Lähetä WhatsAppilla","btn.online":"Varaa verkossa","btn.email":"Lähetä sähköpostilla",
      "t1.t":"3 vuoden takuu","t1.s":"Mekonomenin toimittamille varaosille","t2.t":"Tehdastakuu säilyy","t2.s":"Huollot aina valmistajan huolto-ohjelman mukaan",
      "t3.t":"Usein samana päivänä","t3.s":"Useimmat huollot valmistuvat saman päivän aikana","t4.t":"Maksa erissä","t4.s":"Mekonomen Rahoitus — 12 kk korotonta maksuaikaa",
      "svc.kicker":"Palvelut","svc.h2":"Kaikki palvelut, joita autosi tarvitsee",
      "svc.p":"Merkkiriippumaton huolto ja korjaus kaikille automerkeille — polttomoottori, hybridi ja sähkö. Käytämme alkuperäisiä tai vastaavanlaatuisia varaosia, emme halvimpia tarvikkeita.",
      "f.all":"Kaikki palvelut","f.maint":"Huolto","f.repair":"Korjaus & diagnostiikka","f.season":"Renkaat & kausipalvelut","booknow":"Varaa →",
      "s1.t":"Määräaikaishuolto","s1.p":"Kattava huolto valmistajan huolto-ohjelman mukaisesti. Leimaamme ja rekisteröimme myös sähköisen huoltokirjasi — auton jälleenmyyntiarvo säilyy.","s1.price":"Hinta rekisterinumerolla<small>Näet hinnan syöttämällä auton tiedot</small>",
      "s2.t":"Vuosihuolto & öljynvaihto","s2.p":"Öljyn ja suodattimien vaihto sekä auton perustarkastus. Nopea perushuolto, joka pitää moottorin kunnossa ja takuun voimassa.","s2.price":"alk. 99 €<small>Vuosihuolto öljynvaihdolla</small>",
      "s3.t":"Jarrut & alusta","s3.p":"Jarrulevyjen ja -palojen vaihto, jarrutestit sekä iskunvaimentimien ja jousien korjaus. Turvallisuus ensin — tarkastamme jarrut aina huollon yhteydessä.","s3.price":"Arvio ennen työtä<small>Kirjallinen kustannusarvio</small>",
      "s4.t":"Katsastus & katsastuskorjaukset","s4.p":"Teemme katsastustarkastuksen, päästö- ja OBD-mittaukset ja hoidamme katsastuksen puolestasi. Korjaamme hylkäyssyyt nopeasti ja luotettavasti.","s4.price":"69 €<small>Täydellinen katsastuspalvelu</small>",
      "s5.t":"Moottori & diagnostiikka","s5.p":"Moottorin ja voimansiirron viat paikannetaan moderneilla testereillä ja Mekonomenin MekoTech-diagnostiikalla — moottorinohjaus, ABS, ajonvakautus ja vaihteisto.","s5.price":"Vianetsintä alk. arviolla<small>Tarkka hinta diagnoosin jälkeen</small>",
      "s6.t":"Ilmastointihuolto","s6.p":"Ilmastoinnin täyttö, huolto ja vuototesti molemmille kylmäaineille (R134a ja R1234yf). Viileä ja raikas sisäilma koko kesäksi.","s6.price":"alk. 29 €<small>Sis. tarkastus ja täyttöhuolto</small>",
      "s7.t":"Renkaat & rengashotelli","s7.p":"Renkaiden vaihto, tasapainotus ja korjaukset sekä kausisäilytys rengashotellissamme. Sesonkiaikoina kannattaa varata aika ajoissa.","s7.price":"Vaihto + säilytys<small>Kysy kausihinta varauksessa</small>",
      "s8.t":"Jakopään huolto","s8.p":"Jakohihnan tai -ketjun vaihto vesipumpun kera valmistajan vaihtovälien mukaan — ennen kuin kallis moottorivaurio yllättää.","s8.price":"Hinta automallin mukaan<small>Saat arvion rekisterinumerolla</small>",
      "s9.t":"Sähkö- & hybridiautot","s9.p":"Huollamme ja korjaamme myös sähkö- ja hybridiautot. Korkeajänniteosaaminen ja oikeat työkalut nykyaikaisiin voimalinjoihin.","s9.price":"Kaikki voimalinjat<small>Bensiini · diesel · hybridi · sähkö</small>",
      "steps.kicker":"Ajanvaraus","steps.h2":"Näin huolto toimii — neljässä vaiheessa","steps.p":"Sähköinen ajanvaraus palvelee ympäri vuorokauden. Voit myös soittaa tai laittaa viestin WhatsAppilla — vastaamme nopeasti.",
      "st1.t":"Syötä auton tiedot","st1.p":"Rekisterinumero ja kilometrilukema riittävät alkuun. Valitse palvelu ja kerro lisätiedot vapaasti.",
      "st2.t":"Saat hinta-arvion","st2.p":"Ennalta määritellyistä palveluista näet hinnan heti. Muista töistä saat kirjallisen kustannusarvion ennen aloitusta.",
      "st3.t":"Tuo auto Herttoniemeen","st3.p":"Sahaajankatu 39 — aivan Herttoniemen metroaseman lähellä. Sijaisauto käytössäsi huollon ajaksi, tai odota kahvin ja Wi-Fi:n äärellä.",
      "st4.t":"Nouda valmis auto","st4.p":"Useimmat huollot valmistuvat samana päivänä. Kaikki kulut eriteltynä laskulla, huoltokirja leimattuna — takuu voimassa.",
      "steps.btn1":"Avaa sähköinen ajanvaraus","steps.btn2":"Varaa Mekonomenin kautta",
      "fin.kicker":"Mekonomen Rahoitus","fin.h2":"Mekonomen Rahoitus",
      "fin.lead":"Huollata autosi nyt, maksa erissä! Maksa huoltosi Mekonomen Rahoituksella. Hae rahoituspäätös toimipisteessä, tekstiviestillä tai verkossa, ja valitse laskun saatuasi sinulle sopivin maksuvaihtoehto.",
      "fin.l1":"30–60 päivää ilman kuluja ja korkoja","fin.l2":"12 kk korotonta maksuaikaa","fin.l3":"Useita maksuvaihtoehtoja",
      "fin.tieturva":"Ja jos matkalla sattuu jotain: <b style=\"color:#fff\">Mekonomen Tieturva</b> auttaa tien päällä — tekninen vika, apukäynnistys, rengasrikko, lukittunut ovi tai loppunut polttoaine. Auto korjataan paikan päällä tai hinataan lähimpään Mekonomen Autohuoltoon.",
      "fin.btn":"Kysy rahoituksesta",
      "cmp.kicker":"Miksi ASAP?","cmp.h2":"Merkkihuollon laatu — ilman merkkihuollon hintaa","cmp.p":"Käytämme laadukkaita, kestäviä varaosia emmekä halvimpia tarvikkeita. Siksi voimme myöntää työlle ja osille kunnon takuun.",
      "cmp.th1":"Ominaisuus","cmp.th3":"Merkkihuolto","yes":"Kyllä","varies":"Vaihtelee",
      "c1a":"Kaikki automerkit ja mallit","c1c":"Vain oma merkki","c2a":"Tehdastakuu säilyy","c3a":"Takuu varaosille","c3b":"3 vuotta","c4a":"Takuu työlle","c4b":"12 kk",
      "c5a":"Sähköinen huoltokirja","c6a":"Hinta ennen työn aloitusta","c6b":"Kirjallinen arvio","c6c":"Usein vasta laskulla","c7a":"Maksu erissä, 12 kk korotta","c7c":"Harvoin","c8a":"Sijaisauto huollon ajaksi",
      "w1.t":"Kaikki merkit, yksi korjaamo","w1.p":"Sinun ei tarvitse ajaa merkkihuoltoon — huollamme ja korjaamme kaikki merkit ja mallit, myös sähkö- ja hybridiautot.",
      "w2.t":"Läpinäkyvä hinnoittelu","w2.p":"Saat selkeän arvion etukäteen ja kaikki kulut eriteltynä laskulla. Noudatamme AUNE:n korjausehtoja — lisätyöt sovitaan aina ensin kanssasi.",
      "w3.t":"Nopea läpimeno","w3.p":"Kuusi asentajaa ja tehokas varaosalogistiikka Mekonomenin verkostosta — useimmat huollot valmistuvat samana päivänä.",
      "w4.t":"Aito asiantuntemus","w4.p":"Korjaamopäällikkömme on insinööri, jolla on yli 15 vuoden kokemus alalta. Mekaanikkomme kouluttautuvat jatkuvasti uusimpaan tekniikkaan.",
      "tires.kicker":"Rengaspalvelut","tires.h3":"Kausi vaihtuu — vaihda renkaat ajoissa","tires.p":"Renkaanvaihto, tasapainotus ja turvallinen kausisäilytys rengashotellissa. Tarkastamme samalla renkaiden kunnon ja ilmanpaineet.",
      "tires.l1":"✓ Renkaiden vaihto ja tasapainotus","tires.l2":"✓ Rengashotelli — säilytys oikeissa olosuhteissa","tires.l3":"✓ Rengaskorjaukset ja uusien renkaiden myynti","tires.btn":"Varaa renkaanvaihto",
      "about.kicker":"Meistä","about.h2":"Meistä – Mekonomen Herttoniemi",
      "about.subtitle":"Ammattitaitoista autohuoltoa ja korjausta Helsingissä",
      "about.p1":"Mekonomen Herttoniemi on Helsingissä toimiva monimerkkikorjaamo, joka tarjoaa kattavat huolto- ja korjauspalvelut henkilö- ja pakettiautoille.",
      "about.p2":"Yhdistämme Mekonomenin tunnetun korjaamokonseptin, laadukkaat varaosat ja nykyaikaiset työvälineet omaan vahvaan tekniseen osaamiseemme. Meille tärkeintä on, että asiakkaamme saavat luotettavaa palvelua, laadukasta työnjälkeä ja selkeän käsityksen autonsa huolto- ja korjaustarpeista.",
      "about.p3":"Toimintamme perustuu pitkään kokemukseen autoalalta, ammattitaitoiseen henkilökuntaan ja jatkuvaan teknisen osaamisen kehittämiseen.",
      "about.tagline":"Mekonomen Herttoniemi – Autosi parhaaksi, ammattitaidolla.",
      "about.services":"Monipuoliset autohuolto- ja korjauspalvelut",
      "about.service1":"Määräaikaishuollot ja vuosihuollot","about.service2":"Moottorikorjaukset ja moottorin diagnostiikka","about.service3":"Vaihteistojen huollot ja korjaukset","about.service4":"Sähkö- ja elektroniikkaviat","about.service5":"Vikadiagnostiikka ja ohjainlaitteiden ohjelmointi","about.service6":"Jarrujen huollot ja korjaukset","about.service7":"Jakohihna- ja jakoketjutyöt","about.service8":"Ilmastointihuollot","about.service9":"Rengaspalvelut ja rengashotelli","about.service10":"Hiukkassuodattimien (DPF) huollot ja vaihdot","about.service11":"Sähkö- ja hybridiautojen diagnostiikka sekä akkutestaus","about.service12":"Katsastustarkastukset ja katsastuskorjaukset",
      "about.closing":"Palvelemme asiakkaitamme ammattitaidolla ja huolehdimme siitä, että autosi pysyy turvallisena ja toimintavarmana vuodesta toiseen.",
      "am1":"Sijaisauto","am2":"Rengashotelli","am3":"Katsastuspalvelu","am4":"Kahvi & Wi-Fi","am5":"Odotustilat","am6":"Palvelemme englanniksi","am7":"Yritys- & leasing-asiakkaat",
      "brands.p":"Huollamme muun muassa nämä merkit — ja kaikki muutkin",
      "faq.kicker":"Usein kysyttyä","faq.h2":"Kysymyksiä huollosta ja takuusta",
      "q1":"Säilyykö autoni tehdastakuu, jos huollatan sen teillä?","a1":"Kyllä säilyy. Teemme huollot ja korjaukset aina autonvalmistajan ohjeiden ja huolto-ohjelman mukaan ja käytämme alkuperäisiä tai vastaavanlaatuisia varaosia. Leimaamme tai rekisteröimme huoltokirjasi (myös sähköisen) jokaisen huollon jälkeen.",
      "q2":"Minkä takuun saan työlle ja varaosille?","a2":"Mekonomenin toimittamille varaosille myönnämme 3 vuoden takuun ja tekemällemme työlle 12 kuukauden takuun, ellei muuta ole sovittu. Emme asenna asiakkaan itse tuomia osia, koska emme voi taata niiden laatua.",
      "q3":"Mistä tiedän huollon hinnan etukäteen?","a3":"Ennalta määritellyissä palveluissa (kuten määräaikaishuolto, ilmastointihuolto ja renkaanvaihto) näet hinnan ja vapaat ajat syötettyäsi autosi tiedot ajanvarauksessa. Muista korjauksista saat kirjallisen kustannusarvion AUNE-ehtojen mukaisesti ennen työn aloitusta — ja kaikki kulut eriteltynä laskulla.",
      "q4":"Voinko maksaa huollon erissä?","a4":"Kyllä. Mekonomen Rahoituksella saat 30–60 päivää ilman kuluja ja korkoja sekä jopa 12 kuukautta korotonta maksuaikaa. Rahoitushakemuksen voit tehdä toimipisteessämme, tekstiviestillä tai verkossa.",
      "q5":"Saanko sijaisauton huollon ajaksi?","a5":"Kyllä, sijaisauto on käytettävissäsi huollon tai korjauksen ajaksi, jotta matkasi jatkuu keskeytyksettä. Mainitse tarpeesta jo varatessasi, niin auto on valmiina saapuessasi. Tarjoamme myös rengashotellin ja yritysasiakkaille joustavat järjestelyt.",
      "q6":"Huollatteko sähkö- ja hybridiautoja sekä leasing-autoja?","a6":"Huollamme ja korjaamme kaikki voimalinjat — myös sähkö- ja hybridiautot. Palvelemme myös yritys- ja leasing-asiakkaita; Ayvens- ja NF Fleet -leasingautojen huollot varataan leasingyhtiöiden omien ajanvarauskanavien kautta.",
      "contact.kicker":"Yhteystiedot","contact.h2":"Löydät meidät Herttoniemestä","contact.p":"Sahaajankatu 39, aivan Herttoniemen metroaseman läheisyydessä. Soita, laita WhatsApp-viesti tai tule käymään — vastaamme nopeasti.",
      "cc.dir":"Ajo-ohjeet ja kartta →","cc.phone":"Puhelin","cc.wa":"· myös WhatsApp","cc.email":"Sähköposti","cc.callnow":"Soita nyt","cc.hours":"Aukioloajat",
      "d1":"Maanantai","d2":"Tiistai","d3":"Keskiviikko","d4":"Torstai","d5":"Perjantai","d6":"Lauantai","d7":"Sunnuntai","closed.word":"Suljettu",
      "cc.note":"Kiireellinen asia aukioloaikojen ulkopuolella? Mekonomen Tieturva auttaa tien päällä ympäri vuorokauden.",
      "loc.tag1":"Päätoimipiste","loc.tag2":"Sisarkorjaamo",
      "loc1.p":"Sahaajankatu 39, 00880 Helsinki<br />040 460 8554 · Ma–Pe 8.00–17.00",
      "loc2.p":"ASAP Autohuollon ensimmäinen toimipiste, perustettu 2019. Samat palvelut ja takuut Varsinais-Suomessa.",
      "loc3.p":"Kolmas toimipisteemme Turun seudulla — huollot ja korjaukset kaikille merkeille.",
      "map.kicker":"Kartta","map.h2":"Korjaamo kartalla","map.p":"Sahaajankatu 39, 00880 Helsinki — Herttoniemen teollisuusalueella, metroaseman ja Itäväylän vieressä.",
      "map.dir":"Ajo-ohjeet","map.alt":"Kartta: ASAP Autohuolto, Sahaajankatu 39, Herttoniemi, Helsinki",
      "foot.p":"Merkkiriippumaton autohuolto ja -korjaamo Herttoniemessä. Osa Mekonomen-ketjua — Pohjoismaiden suurinta autokorjaamoketjua. Huollamme ja korjaamme kaikki merkit, tehdastakuu säilyttäen.",
      "fl1":"Määräaikaishuolto","fl2":"Vuosihuolto & öljynvaihto","fl3":"Jarrut & alusta","fl4":"Katsastuspalvelu","fl5":"Ilmastointihuolto","fl6":"Renkaat & rengashotelli",
      "foot.hours":"Ma–Pe 8.00–17.00","foot.copy":"ASAP Autohuolto Oy · Y-tunnus 3479958-6 · Helsinki","foot.tag":"Uusi ilme: AutoFit → Mekonomen Autohuolto","result.default":"Huoltopyyntösi on koottu","alt.workshop":"Auto nosturilla ASAP Autohuollon korjaamohallissa tarkastusta varten","alt.tires":"Mekaanikko kantaa auton rengasta korjaamolla renkaanvaihdossa","alt.brakes":"Mekaanikon kädet asentamassa uutta jarrulevyä autoon","map.aria":"Kartta: ASAP Autohuolto, Sahaajankatu 39, Helsinki"
    },
    services: {
      maaraaikaishuolto:{label:"Määräaikaishuolto", est:"Hinta näytetään rekisterinumeron perusteella ajanvarauksessa — huolto tehdään valmistajan ohjelman mukaan ja huoltokirja leimataan."},
      vuosihuolto:{label:"Vuosihuolto / öljynvaihto", est:"<b>alk. 99 €</b> — vuosihuolto öljynvaihdolla. Tarkka hinta vahvistetaan autosi mukaan ennen työtä."},
      jarrut:{label:"Jarrut ja alusta", est:"Saat kirjallisen kustannusarvion tarkastuksen jälkeen ennen työn aloitusta — ei yllätyksiä laskulla."},
      katsastus:{label:"Katsastus ja katsastuskorjaukset", est:"<b>69 €</b> — täydellinen katsastuspalvelu. Mahdolliset korjaukset arvioidaan erikseen ennen työtä."},
      moottori:{label:"Moottori, diagnostiikka ja vianetsintä", est:"Vika paikannetaan diagnostiikalla, minkä jälkeen saat tarkan kustannusarvion korjauksesta."},
      ilmastointi:{label:"Ilmastointihuolto", est:"<b>alk. 29 €</b> — ilmastointihuolto. Koskee R134a-järjestelmiä; R1234yf hinnoitellaan autosi mukaan."},
      renkaat:{label:"Renkaanvaihto / rengashotelli", est:"Kausihinta vahvistetaan varauksen yhteydessä — kerro lisätiedoissa, tarvitsetko myös säilytyksen."},
      jakopaa:{label:"Jakopään huolto", est:"Hinta määräytyy automallin mukaan — saat arvion rekisterinumerolla ennen varauksen vahvistusta."},
      muu:{label:"Muu huolto tai korjaus", est:"Kuvaile tarve lisätiedoissa, niin arvioimme työn ja hinnan ja otamme yhteyttä."}
    }
  },
  en: {
    title: "ASAP Autohuolto | Mekonomen Car Repair Herttoniemi Helsinki",
    meta: "ASAP Autohuolto is a Mekonomen car repair shop in Herttoniemi, Helsinki. Service and repairs for all makes at Sahaajankatu 39. Book online or request a quote.",
    kmLocale: "en-GB",
    status: { open:"Open now — we close at 17.00", closing:"Closing in one hour — we close at 17.00", later:"Closed — we open today at 8.00", next:"Closed — we open at 8.00 on the next working day", topOpen:"Open now · Mon–Fri 8.00–17.00 · Herttoniemi, Helsinki", topClosing:"Closing in one hour · Mon–Fri 8.00–17.00 · Herttoniemi, Helsinki", topClosed:"Closed · Mon–Fri 8.00–17.00 · Herttoniemi, Helsinki", today:"today" },
    resultTitle: "Service request",
    wa: { greet:"Hi ASAP Autohuolto! I'd like to book a service.", service:"Service: ", car:"Car: ", notes:"Details: ", subject:"Service booking " },
    dict: {
      "cookie.title":"Privacy and cookies","cookie.text":"This website does not collect personal information. Personal details such as name, phone number and registration number are collected only when you use the external booking or quote form. We store only your cookie preference on this device.","cookie.accept":"Accept","cookie.necessary":"Necessary only","cookie.settings":"Cookie settings",
      "choice.quote.t":"Ask for a quote","choice.quote.s":"A price estimate from your car details — no commitment","choice.book.t":"Book a service","choice.book.s":"Choose a service and available time in the online booking system","quote.h2":"Ask for a quote — estimate instantly","quote.go":"Request a quote — open the quote form","bk.h2":"Book a service","bk.sub":"Fill in your details and preferred day, and we will confirm your service time by phone or message. You can also book directly online.","bk.name":"Name *","bk.namePh":"First name Last name","bk.phone":"Phone number *","bk.date":"Preferred day *","bk.notesPh":"E.g. I prefer a morning slot, I need a courtesy car…","bk.err":"Fill in your name, phone number, registration number, service and preferred day.","bk.go":"Send booking request","bk.fine":"We always confirm the time before the service. In a hurry, call 040 460 8554.","bk.resultDefault":"Your booking request is ready",
      "top.book":"⊕ Book your service here!","hero.quote":"Request a quote","band.h1":"Care for your car – A quality alternative to dealer servicing &gt;&gt;<br />Mekonomen Car Workshop Helsinki","band.sub":"ASAP Autohuolto · Herttoniemi — servicing and repairs for all makes, including electric and hybrid cars.","band.btn1":"Book your tyre change here","band.btn2":"Book your service here","car.prev":"Previous image","car.next":"Next image","trio1.t":"Scheduled servicing","trio1.p":"Every service follows the manufacturer programme — your factory warranty stays valid and your service book is stamped, digital included.","trio2.t":"Repairs","trio2.p":"Brakes, suspension, engine and diagnostics — the price agreed in writing before work starts, no surprises on the bill.","trio3.t":"Your car, back in shape","trio3.p":"Inspection service, tyre changes and tyre hotel, plus air conditioning service — most jobs finished the same day.","trio.more":"Explore our services →","trio.book":"Book a time →","guar.h2":"We give at least a three-year warranty on parts!","g1.t":"All car makes","g1.p":"We service and repair all makes — including electric and hybrid cars. Our mechanics combine years of experience with modern technology and manufacturer recommendations.","g2.t":"Customer-focused service","g2.p":"Our wide range of servicing and repair is built on honest, flexible, customer-friendly service — a courtesy car, a tyre hotel and the price agreed before work.","g3.t":"High expertise","g3.p":"Our workshop manager is an engineer with over 15 years of experience. Our mechanics train continuously on the latest technology — that is why we can give a proper warranty.","chain.h2":"Mekonomen is the Nordic region's largest car workshop chain","chain.p":"We are a full-service workshop and part of Mekonomen, the Nordic region's largest workshop chain — over 80 locations in Finland. The same familiar Herttoniemi team, now backed by the chain: a 3-year parts warranty, Mekonomen Financing and Tieturva.","rev.t":"Customer reviews","rev.score":"4.2 / 5 (81 reviews)","foot.hours2":"Open weekdays Mon–Fri 8.00–17.00","foot.expert":"We are your car service experts!",
      "nav.services":"Services","nav.booking":"Booking","nav.finance":"Financing","nav.about":"About us","nav.contact":"Contact","nav.mobile":"Mobile navigation","menu.open":"Open menu","menu.close":"Close menu",
      "cta.book":"Book a service","cta.call":"Call 040 460 8554",
      "hero.kicker":"Mekonomen Car Service · Herttoniemi, Helsinki",
      "hero.h1":"The affordable alternative to <span class=\"yl\">dealer servicing</span> in Herttoniemi",
      "hero.lede":"Servicing and repairs for all makes and models — including electric and hybrid cars. The same familiar Herttoniemi team, now backed by the Nordic region's largest workshop chain.",
      "hero.cta2":"Services & prices","hero.rating":"4.2 · 81 Google reviews","hero.chip2":"Founded 2019 · 3 locations",
      "hero.scroll":"Scroll — the engine comes apart",
      "hero.canvasAlt":"An engine that disassembles piece by piece as you scroll down the page",
      "cap1.t":"We know your engine — inside and out","cap1.s":"An engineer-led workshop with over 15 years of experience behind every job.",
      "cap2.t":"3-year warranty on parts","cap2.s":"And a 12-month warranty on labour. We only fit quality Mekonomen parts.",
      "cap3.t":"Your factory warranty stays valid","cap3.s":"Every service follows the manufacturer's programme — and we stamp your service book, digital included.",
      "cap4.t":"The price is agreed before we start","cap4.s":"A written estimate before any work begins — no surprises on the bill.",
      "book.kicker":"Booking","book.h2":"Ask for a quote or book a service",
      "book.p":"Choose whichever suits you: ask for a quote with a price estimate first, or book a service time directly. Two separate forms — we always confirm the time and exact price before any work starts.",
      "book.b1":"Most services are finished the same day","book.b2":"A courtesy car while yours is with us","book.b3":"Or call or WhatsApp us — we reply fast",
      "book.online":"Book directly online",
      "form.h2":"Your car's details","form.sub":"Enter your car's details and we'll put your service request together. We confirm the time and exact price before any work.",
      "form.plate":"Registration number *","form.km":"Mileage (km)","form.service":"What does your car need? *","form.notes":"Additional details (optional)",
      "form.notesPh":"E.g. brakes squeak, inspection due next week…",
      "form.err":"Add your registration number and choose a service to continue.",
      "form.go":"See estimate & continue","form.fine":"Or book directly online — online booking is open around the clock.",
      "o.0":"Choose a service…","o.1":"Scheduled service","o.2":"Annual service / oil change","o.3":"Brakes & suspension","o.4":"Inspection & inspection repairs","o.5":"Engine, diagnostics & fault finding","o.6":"Air conditioning service","o.7":"Tyre change / tyre hotel","o.8":"Timing belt / chain service","o.9":"Other service or repair",
      "btn.wa":"Send via WhatsApp","btn.online":"Book online","btn.email":"Send by email",
      "t1.t":"3-year warranty","t1.s":"On parts supplied by Mekonomen","t2.t":"Factory warranty stays valid","t2.s":"Every service follows the manufacturer's programme",
      "t3.t":"Often the same day","t3.s":"Most services are completed within the day","t4.t":"Pay in instalments","t4.s":"Mekonomen Financing — 12 months interest-free",
      "svc.kicker":"Services","svc.h2":"Every service your car needs",
      "svc.p":"Independent servicing and repairs for all makes — petrol, diesel, hybrid and electric. We use original or equivalent-quality parts, never the cheapest alternatives.",
      "f.all":"All services","f.maint":"Servicing","f.repair":"Repairs & diagnostics","f.season":"Tyres & seasonal","booknow":"Book →",
      "s1.t":"Scheduled service","s1.p":"A full service to the manufacturer's programme. We also stamp and register your digital service book — protecting your car's resale value.","s1.price":"Price by reg. number<small>Enter your car's details to see the price</small>",
      "s2.t":"Annual service & oil change","s2.p":"Oil and filter change plus a basic health check. A quick essential service that keeps your engine healthy and your warranty valid.","s2.price":"from €99<small>Annual service incl. oil change</small>",
      "s3.t":"Brakes & suspension","s3.p":"Brake disc and pad replacement, brake testing, and shock absorber and spring repairs. Safety first — we check your brakes at every service.","s3.price":"Estimate first<small>Written estimate before work</small>",
      "s4.t":"Inspection & inspection repairs","s4.p":"We run the pre-inspection check, emissions and OBD tests, and handle the inspection for you. Failures are fixed quickly and reliably.","s4.price":"€69<small>Complete inspection service</small>",
      "s5.t":"Engine & diagnostics","s5.p":"Engine and drivetrain faults are pinpointed with modern testers and Mekonomen's MekoTech diagnostics — engine management, ABS, stability control and gearbox.","s5.price":"Fault finding<small>Exact price after diagnosis</small>",
      "s6.t":"Air conditioning service","s6.p":"A/C refill, service and leak test for both refrigerants (R134a and R1234yf). Cool, fresh air all summer long.","s6.price":"from €29<small>Incl. check and refill service</small>",
      "s7.t":"Tyres & tyre hotel","s7.p":"Tyre changes, balancing and repairs, plus seasonal storage in our tyre hotel. Book early during the changeover season.","s7.price":"Change + storage<small>Ask for the seasonal price when booking</small>",
      "s8.t":"Timing belt / chain service","s8.p":"Timing belt or chain replacement, water pump included, at the manufacturer's intervals — before an expensive engine failure surprises you.","s8.price":"Price by car model<small>Get an estimate with your reg. number</small>",
      "s9.t":"Electric & hybrid cars","s9.p":"We also service and repair electric and hybrid cars. High-voltage expertise and the right tools for modern drivetrains.","s9.price":"All drivetrains<small>Petrol · diesel · hybrid · electric</small>",
      "steps.kicker":"Booking","steps.h2":"How it works — in four steps","steps.p":"Online booking is open around the clock. You can also call or send us a WhatsApp message — we reply quickly.",
      "st1.t":"Enter your car's details","st1.p":"Registration number and mileage are enough to start. Choose the service and tell us anything else in your own words.",
      "st2.t":"Get your estimate","st2.p":"Fixed-price services show the price right away. For other work you get a written estimate before we start.",
      "st3.t":"Bring your car to Herttoniemi","st3.p":"Sahaajankatu 39 — right by Herttoniemi metro station. Use a courtesy car during the service, or wait with coffee and Wi-Fi.",
      "st4.t":"Collect your finished car","st4.p":"Most services are finished the same day. Every cost itemised on the invoice, service book stamped — warranty in force.",
      "steps.btn1":"Open online booking","steps.btn2":"Book via Mekonomen",
      "fin.kicker":"Mekonomen Financing","fin.h2":"Mekonomen Financing",
      "fin.lead":"Pay for your service with Mekonomen Financing. Apply at the workshop, by text message or online, and once your invoice arrives, choose the payment option that suits you.",
      "fin.l1":"30–60 days with no fees or interest","fin.l2":"12 months interest-free","fin.l3":"Several payment options",
      "fin.tieturva":"And if something happens on the road: <b style=\"color:#fff\">Mekonomen Tieturva</b> roadside assistance helps — technical fault, jump start, puncture, locked door or an empty tank. Your car is fixed on the spot or towed to the nearest Mekonomen workshop.",
      "fin.btn":"Ask about financing",
      "cmp.kicker":"Why ASAP?","cmp.h2":"Dealer-level quality — without the dealer price","cmp.p":"We use quality, durable parts — never the cheapest alternatives. That's why we can give our work and parts a proper warranty.",
      "cmp.th1":"Feature","cmp.th3":"Dealer service","yes":"Yes","varies":"Varies",
      "c1a":"All makes and models","c1c":"Own brand only","c2a":"Factory warranty stays valid","c3a":"Warranty on parts","c3b":"3 years","c4a":"Warranty on labour","c4b":"12 months",
      "c5a":"Digital service book","c6a":"Price before work starts","c6b":"Written estimate","c6c":"Often only on the invoice","c7a":"Instalments, 12 months interest-free","c7c":"Rarely","c8a":"Courtesy car during service",
      "w1.t":"All makes, one workshop","w1.p":"No need to drive to the dealer — we service and repair all makes and models, including electric and hybrid cars.",
      "w2.t":"Transparent pricing","w2.p":"A clear estimate up front and every cost itemised on your invoice. We follow the AUNE repair terms — extra work is always agreed with you first.",
      "w3.t":"Fast turnaround","w3.p":"Six mechanics and efficient parts logistics from the Mekonomen network — most services are finished the same day.",
      "w4.t":"Real expertise","w4.p":"Our workshop manager is an engineer with over 15 years in the trade. Our mechanics train continuously on the latest technology.",
      "tires.kicker":"Tyre services","tires.h3":"The season is changing — change your tyres in time","tires.p":"Tyre changes, balancing and safe seasonal storage in our tyre hotel. We also check tyre condition and pressures while we're at it.",
      "tires.l1":"✓ Tyre change and balancing","tires.l2":"✓ Tyre hotel — stored in the right conditions","tires.l3":"✓ Tyre repairs and new tyre sales","tires.btn":"Book a tyre change",
      "about.kicker":"About us","about.h2":"About us – Mekonomen Herttoniemi",
      "about.subtitle":"Professional car servicing and repairs in Helsinki",
      "about.p1":"Mekonomen Herttoniemi is a multi-brand repair shop in Helsinki, providing comprehensive servicing and repairs for passenger cars and vans.",
      "about.p2":"We combine Mekonomen's recognised workshop concept, quality spare parts and modern equipment with our strong technical expertise. Our priority is to give customers reliable service, high-quality workmanship and a clear understanding of their car's servicing and repair needs.",
      "about.p3":"Our work is built on extensive experience in the automotive industry, skilled staff and the continuous development of our technical expertise.",
      "about.tagline":"Mekonomen Herttoniemi — For your car, professionally.",
      "about.services":"Comprehensive car servicing and repairs",
      "about.service1":"Scheduled and annual servicing","about.service2":"Engine repairs and diagnostics","about.service3":"Transmission servicing and repairs","about.service4":"Electrical and electronic faults","about.service5":"Fault diagnostics and control unit programming","about.service6":"Brake servicing and repairs","about.service7":"Timing belt and timing chain work","about.service8":"Air conditioning servicing","about.service9":"Tyre services and tyre hotel","about.service10":"Diesel particulate filter (DPF) servicing and replacement","about.service11":"Electric and hybrid vehicle diagnostics and battery testing","about.service12":"Pre-inspection checks and inspection repairs",
      "about.closing":"We serve our customers with expertise and help keep their cars safe and reliable, year after year.",
      "am1":"Courtesy car","am2":"Tyre hotel","am3":"Inspection service","am4":"Coffee & Wi-Fi","am5":"Waiting lounge","am6":"We speak English","am7":"Business & leasing customers",
      "brands.p":"We service these makes — and all the others too",
      "faq.kicker":"FAQ","faq.h2":"Questions about servicing and warranty",
      "q1":"Will my car's factory warranty stay valid if I have it serviced with you?","a1":"Yes, it does. We always carry out servicing and repairs to the manufacturer's instructions and service programme, using original or equivalent-quality parts. We stamp or register your service book (including the digital one) after every service.",
      "q2":"What warranty do I get on work and parts?","a2":"Parts supplied by Mekonomen carry a 3-year warranty, and our workmanship a 12-month warranty, unless otherwise agreed. We don't fit parts supplied by customers, because we can't guarantee their quality.",
      "q3":"How do I know the price in advance?","a3":"For fixed-price services (such as scheduled servicing, A/C service and tyre changes) you see the price and available times once you've entered your car's details in the booking. For other repairs you receive a written estimate under the AUNE terms before work begins — and every cost itemised on the invoice.",
      "q4":"Can I pay for the service in instalments?","a4":"Yes. With Mekonomen Financing you get 30–60 days with no fees or interest, and up to 12 months interest-free. You can apply at our workshop, by text message or online.",
      "q5":"Can I get a courtesy car during the service?","a5":"Yes, a courtesy car is available while your car is being serviced or repaired, so your journey continues uninterrupted. Mention it when booking and the car will be ready when you arrive. We also offer a tyre hotel and flexible arrangements for business customers.",
      "q6":"Do you service electric and hybrid cars, and leasing cars?","a6":"We service and repair all drivetrains — including electric and hybrid cars. We also serve business and leasing customers; services for Ayvens and NF Fleet leasing cars are booked through the leasing companies' own booking channels.",
      "contact.kicker":"Contact","contact.h2":"Find us in Herttoniemi","contact.p":"Sahaajankatu 39, right near Herttoniemi metro station. Call, send a WhatsApp message or drop by — we reply quickly.",
      "cc.dir":"Directions & map →","cc.phone":"Phone","cc.wa":"· also on WhatsApp","cc.email":"Email","cc.callnow":"Call now","cc.hours":"Opening hours",
      "d1":"Monday","d2":"Tuesday","d3":"Wednesday","d4":"Thursday","d5":"Friday","d6":"Saturday","d7":"Sunday","closed.word":"Closed",
      "cc.note":"Something urgent outside opening hours? Mekonomen Tieturva roadside assistance helps around the clock.",
      "loc.tag1":"Main workshop","loc.tag2":"Sister workshop",
      "loc1.p":"Sahaajankatu 39, 00880 Helsinki<br />040 460 8554 · Mon–Fri 8.00–17.00",
      "loc2.p":"ASAP Autohuolto's first workshop, founded in 2019. The same services and warranties in Southwest Finland.",
      "loc3.p":"Our third workshop in the Turku region — servicing and repairs for all makes.",
      "map.kicker":"Map","map.h2":"The workshop on the map","map.p":"Sahaajankatu 39, 00880 Helsinki — in the Herttoniemi industrial area, next to the metro station and the Itäväylä highway.",
      "map.dir":"Directions","map.alt":"Map: ASAP Autohuolto, Sahaajankatu 39, Herttoniemi, Helsinki",
      "foot.p":"Independent car servicing and repairs in Herttoniemi. Part of the Mekonomen chain — the Nordic region's largest workshop chain. We service and repair all makes, keeping your factory warranty valid.",
      "fl1":"Scheduled service","fl2":"Annual service & oil change","fl3":"Brakes & suspension","fl4":"Inspection service","fl5":"Air conditioning service","fl6":"Tyres & tyre hotel",
      "foot.hours":"Mon–Fri 8.00–17.00","foot.copy":"ASAP Autohuolto Oy · Business ID 3479958-6 · Helsinki","foot.tag":"New look: AutoFit → Mekonomen Car Service","result.default":"Your service request is ready","alt.workshop":"A car on a lift in the ASAP Autohuolto workshop hall during an inspection","alt.tires":"A mechanic carrying a car tyre during a tyre change at the workshop","alt.brakes":"A mechanic's hands fitting a new brake disc to a car","map.aria":"Map: ASAP Autohuolto, Sahaajankatu 39, Helsinki"
    },
    services: {
      maaraaikaishuolto:{label:"Scheduled service", est:"The price is shown by registration number in the booking — the service follows the manufacturer's programme and your service book is stamped."},
      vuosihuolto:{label:"Annual service / oil change", est:"<b>from €99</b> — annual service including oil change. The exact price is confirmed for your car before the work."},
      jarrut:{label:"Brakes & suspension", est:"You receive a written estimate after the inspection, before any work starts — no surprises on the invoice."},
      katsastus:{label:"Inspection & inspection repairs", est:"<b>€69</b> — complete inspection service. Any repairs are estimated separately before the work."},
      moottori:{label:"Engine, diagnostics & fault finding", est:"The fault is pinpointed with diagnostics, after which you get an exact estimate for the repair."},
      ilmastointi:{label:"Air conditioning service", est:"<b>from €29</b> — A/C service. Applies to R134a systems; R1234yf is priced for your car."},
      renkaat:{label:"Tyre change / tyre hotel", est:"The seasonal price is confirmed when booking — tell us in the details if you also need storage."},
      jakopaa:{label:"Timing belt / chain service", est:"The price depends on your car model — you get an estimate by registration number before the booking is confirmed."},
      muu:{label:"Other service or repair", est:"Describe what you need in the details, and we'll assess the work and price and get back to you."}
    }
  },
  sv: {
    title: "ASAP Autohuolto | Mekonomen bilverkstad Hertonäs Helsingfors",
    meta: "ASAP Autohuolto är en Mekonomen-verkstad i Hertonäs, Helsingfors. Service och reparationer för alla bilmärken på Sahaajankatu 39. Boka online eller begär offert.",
    kmLocale: "sv-SE",
    status: { open:"Öppet nu — vi stänger kl. 17.00", closing:"Stänger om en timme — vi stänger kl. 17.00", later:"Stängt — vi öppnar i dag kl. 8.00", next:"Stängt — vi öppnar kl. 8.00 nästa vardag", topOpen:"Öppet nu · Mån–Fre 8.00–17.00 · Hertonäs, Helsingfors", topClosing:"Stänger om en timme · Mån–Fre 8.00–17.00 · Hertonäs, Helsingfors", topClosed:"Stängt · Mån–Fre 8.00–17.00 · Hertonäs, Helsingfors", today:"i dag" },
    resultTitle: "Serviceförfrågan",
    wa: { greet:"Hej ASAP Autohuolto! Jag vill boka en service.", service:"Tjänst: ", car:"Bil: ", notes:"Övrigt: ", subject:"Servicebokning " },
    dict: {
      "cookie.title":"Integritet och cookies","cookie.text":"Denna webbplats samlar inte personuppgifter. Personuppgifter som namn, telefonnummer och registreringsnummer samlas endast in när du använder det externa boknings- eller offertformuläret. Vi lagrar endast ditt cookieval på den här enheten.","cookie.accept":"Acceptera","cookie.necessary":"Endast nödvändiga","cookie.settings":"Cookieinställningar",
      "choice.quote.t":"Begär en offert","choice.quote.s":"En prisuppskattning med bilens uppgifter — utan förbindelse","choice.book.t":"Boka servicetid","choice.book.s":"Välj tjänst och ledig tid direkt i onlinebokningen","quote.h2":"Begär en offert — uppskattning direkt","quote.go":"Begär en offert — öppna offertformuläret","bk.h2":"Boka servicetid","bk.sub":"Fyll i dina uppgifter och önskad dag, så bekräftar vi servicetiden per telefon eller meddelande. Du kan också boka direkt online.","bk.name":"Namn *","bk.namePh":"Förnamn Efternamn","bk.phone":"Telefonnummer *","bk.date":"Önskad dag *","bk.notesPh":"T.ex. jag önskar morgontid, jag behöver lånebil…","bk.err":"Fyll i namn, telefonnummer, registreringsnummer, tjänst och önskad dag.","bk.go":"Skicka bokningsförfrågan","bk.fine":"Vi bekräftar alltid tiden före servicen. Vid brådska, ring 040 460 8554.","bk.resultDefault":"Din bokningsförfrågan är klar",
      "top.book":"⊕ Boka servicetid här!","hero.quote":"Begär offert","band.h1":"Omsorg om din bil – Ett kvalitativt alternativ till märkesservice &gt;&gt;<br />Mekonomen Bilverkstad Helsingfors","band.sub":"ASAP Autohuolto · Hertonäs — service och reparationer för alla märken, även el- och hybridbilar.","band.btn1":"Boka däckbyte för din bil här","band.btn2":"Boka servicetid för din bil här","car.prev":"Föregående bild","car.next":"Nästa bild","trio1.t":"Ordinarie service","trio1.p":"All service enligt tillverkarens program — fabriksgarantin gäller och serviceboken stämplas, även den digitala.","trio2.t":"Reparationer","trio2.p":"Bromsar, chassi, motor och diagnostik — priset klart skriftligen innan arbetet börjar, inga överraskningar på fakturan.","trio3.t":"Din bil i toppskick","trio3.p":"Besiktningstjänst, däckbyte och däckhotell samt AC-service — de flesta arbeten blir klara samma dag.","trio.more":"Se våra tjänster →","trio.book":"Boka tid →","guar.h2":"Vi ger minst tre års garanti på reservdelar!","g1.t":"Alla bilmärken","g1.p":"Vi servar och reparerar alla märken — även el- och hybridbilar. Våra mekaniker kombinerar lång erfarenhet med modern teknik och tillverkarnas rekommendationer.","g2.t":"Kundfokuserad service","g2.p":"Våra mångsidiga service- och reparationstjänster bygger på ärlig och flexibel kundservice — lånebil, däckhotell och priset klart innan arbetet.","g3.t":"Hög kompetens","g3.p":"Vår verkstadschef är ingenjör med över 15 års erfarenhet. Våra mekaniker utbildar sig kontinuerligt i den nyaste tekniken — därför kan vi ge ordentlig garanti.","chain.h2":"Mekonomen är Nordens största bilverkstadskedja","chain.p":"Vi är en fullserviceverkstad och en del av Mekonomen, Nordens största verkstadskedja — över 80 verkstäder i Finland. Samma välbekanta team i Hertonäs, nu med kedjans stöd: 3 års reservdelsgaranti, Mekonomen Finansiering och Tieturva.","rev.t":"Kundrecensioner","rev.score":"4,2 / 5 (81 recensioner)","foot.hours2":"Öppet vardagar mån–fre kl. 8.00–17.00","foot.expert":"Vi är experter på din bilservice!",
      "nav.services":"Tjänster","nav.booking":"Bokning","nav.finance":"Finansiering","nav.about":"Om oss","nav.contact":"Kontakt","nav.mobile":"Mobilmeny","menu.open":"Öppna menyn","menu.close":"Stäng menyn",
      "cta.book":"Boka service","cta.call":"Ring 040 460 8554",
      "hero.kicker":"Mekonomen Bilservice · Hertonäs, Helsingfors",
      "hero.h1":"Det prisvärda alternativet till <span class=\"yl\">märkesservice</span> i Hertonäs",
      "hero.lede":"Service och reparationer för alla märken och modeller — även el- och hybridbilar. Samma välbekanta team i Hertonäs, nu med stöd av Nordens största verkstadskedja.",
      "hero.cta2":"Tjänster & priser","hero.rating":"4,2 · 81 Google-recensioner","hero.chip2":"Grundat 2019 · 3 verkstäder",
      "hero.scroll":"Scrolla — motorn plockas isär",
      "hero.canvasAlt":"En motor som plockas isär bit för bit när du scrollar ner på sidan",
      "cap1.t":"Vi kan din motor — utan och innan","cap1.s":"En verkstadschef med ingenjörsbakgrund och över 15 års erfarenhet bakom varje jobb.",
      "cap2.t":"3 års garanti på reservdelar","cap2.s":"Och 12 månaders garanti på arbetet. Vi monterar bara Mekonomen-delar av hög kvalitet.",
      "cap3.t":"Din fabriksgaranti gäller","cap3.s":"All service följer tillverkarens serviceprogram — och vi stämplar din servicebok, även den digitala.",
      "cap4.t":"Priset är klart innan vi börjar","cap4.s":"En skriftlig kostnadsberäkning innan arbetet börjar — inga överraskningar på fakturan.",
      "book.kicker":"Bokning","book.h2":"Begär en offert eller boka servicetid",
      "book.p":"Välj det som passar dig: begär först en offert med prisuppskattning, eller boka en servicetid direkt. Två separata formulär — vi bekräftar alltid tid och exakt pris innan arbetet börjar.",
      "book.b1":"De flesta servicearbeten blir klara samma dag","book.b2":"Lånebil medan din bil är hos oss","book.b3":"Eller ring eller skicka ett WhatsApp-meddelande — vi svarar snabbt",
      "book.online":"Boka direkt online",
      "form.h2":"Din bils uppgifter","form.sub":"Fyll i din bils uppgifter så sätter vi ihop din serviceförfrågan. Vi bekräftar tid och exakt pris innan arbetet.",
      "form.plate":"Registreringsnummer *","form.km":"Mätarställning (km)","form.service":"Vad behöver din bil? *","form.notes":"Övriga uppgifter (valfritt)",
      "form.notesPh":"T.ex. bromsarna gnisslar, besiktning nästa vecka…",
      "form.err":"Fyll i registreringsnummer och välj en tjänst för att fortsätta.",
      "form.go":"Se uppskattning & fortsätt","form.fine":"Eller boka direkt online — onlinebokningen är öppen dygnet runt.",
      "o.0":"Välj tjänst…","o.1":"Ordinarie service","o.2":"Årsservice / oljebyte","o.3":"Bromsar & chassi","o.4":"Besiktning & besiktningsreparationer","o.5":"Motor, diagnostik & felsökning","o.6":"AC-service","o.7":"Däckbyte / däckhotell","o.8":"Kamremsservice","o.9":"Annan service eller reparation",
      "btn.wa":"Skicka via WhatsApp","btn.online":"Boka online","btn.email":"Skicka via e-post",
      "t1.t":"3 års garanti","t1.s":"På reservdelar från Mekonomen","t2.t":"Fabriksgarantin gäller","t2.s":"All service enligt tillverkarens program",
      "t3.t":"Ofta samma dag","t3.s":"De flesta servicearbeten blir klara under dagen","t4.t":"Betala i delar","t4.s":"Mekonomen Finansiering — 12 månader räntefritt",
      "svc.kicker":"Tjänster","svc.h2":"Alla tjänster din bil behöver",
      "svc.p":"Märkesoberoende service och reparationer för alla bilar — bensin, diesel, hybrid och el. Vi använder originaldelar eller delar av motsvarande kvalitet, aldrig de billigaste alternativen.",
      "f.all":"Alla tjänster","f.maint":"Service","f.repair":"Reparation & diagnostik","f.season":"Däck & säsongstjänster","booknow":"Boka →",
      "s1.t":"Ordinarie service","s1.p":"En fullständig service enligt tillverkarens program. Vi stämplar och registrerar även din digitala servicebok — bilens andrahandsvärde bevaras.","s1.price":"Pris med reg.nummer<small>Fyll i bilens uppgifter för att se priset</small>",
      "s2.t":"Årsservice & oljebyte","s2.p":"Byte av olja och filter samt en grundkontroll av bilen. En snabb basservice som håller motorn i skick och garantin giltig.","s2.price":"från 99 €<small>Årsservice inkl. oljebyte</small>",
      "s3.t":"Bromsar & chassi","s3.p":"Byte av bromsskivor och belägg, bromstester samt reparation av stötdämpare och fjädrar. Säkerheten först — vi kontrollerar alltid bromsarna vid service.","s3.price":"Uppskattning först<small>Skriftlig kostnadsberäkning</small>",
      "s4.t":"Besiktning & besiktningsreparationer","s4.p":"Vi gör besiktningskontrollen, avgas- och OBD-mätningarna och sköter besiktningen åt dig. Underkända punkter åtgärdar vi snabbt och pålitligt.","s4.price":"69 €<small>Komplett besiktningstjänst</small>",
      "s5.t":"Motor & diagnostik","s5.p":"Fel i motor och drivlina lokaliseras med moderna testare och Mekonomens MekoTech-diagnostik — motorstyrning, ABS, antisladd och växellåda.","s5.price":"Felsökning<small>Exakt pris efter diagnos</small>",
      "s6.t":"AC-service","s6.p":"Påfyllning, service och läcktest av AC för båda köldmedierna (R134a och R1234yf). Sval och fräsch luft hela sommaren.","s6.price":"från 29 €<small>Inkl. kontroll och påfyllning</small>",
      "s7.t":"Däck & däckhotell","s7.p":"Däckbyte, balansering och reparationer samt säsongsförvaring i vårt däckhotell. Boka i god tid under säsongen.","s7.price":"Byte + förvaring<small>Fråga om säsongspris vid bokning</small>",
      "s8.t":"Kamremsservice","s8.p":"Byte av kamrem eller kamkedja inklusive vattenpump enligt tillverkarens intervaller — innan ett dyrt motorhaveri överraskar dig.","s8.price":"Pris efter bilmodell<small>Få en uppskattning med reg.numret</small>",
      "s9.t":"El- & hybridbilar","s9.p":"Vi servar och reparerar även el- och hybridbilar. Högvoltskunnande och rätt verktyg för moderna drivlinor.","s9.price":"Alla drivlinor<small>Bensin · diesel · hybrid · el</small>",
      "steps.kicker":"Bokning","steps.h2":"Så går det till — i fyra steg","steps.p":"Onlinebokningen är öppen dygnet runt. Du kan också ringa eller skicka ett WhatsApp-meddelande — vi svarar snabbt.",
      "st1.t":"Fyll i bilens uppgifter","st1.p":"Registreringsnummer och mätarställning räcker för att börja. Välj tjänst och berätta fritt om övrigt.",
      "st2.t":"Få en prisuppskattning","st2.p":"För fasta tjänster ser du priset direkt. För övriga arbeten får du en skriftlig uppskattning innan vi börjar.",
      "st3.t":"Lämna bilen i Hertonäs","st3.p":"Sahaajankatu 39 — alldeles nära Hertonäs metrostation. Använd lånebil under servicen, eller vänta med kaffe och Wi-Fi.",
      "st4.t":"Hämta den färdiga bilen","st4.p":"De flesta servicearbeten blir klara samma dag. Alla kostnader specificerade på fakturan, serviceboken stämplad — garantin gäller.",
      "steps.btn1":"Öppna onlinebokningen","steps.btn2":"Boka via Mekonomen",
      "fin.kicker":"Mekonomen Finansiering","fin.h2":"Mekonomen Finansiering",
      "fin.lead":"Betala servicen med Mekonomen Finansiering. Ansök i verkstaden, via sms eller online, och välj det betalningsalternativ som passar dig när fakturan kommer.",
      "fin.l1":"30–60 dagar utan avgifter och ränta","fin.l2":"12 månader räntefritt","fin.l3":"Flera betalningsalternativ",
      "fin.tieturva":"Och om något händer på vägen: <b style=\"color:#fff\">Mekonomen Tieturva</b> hjälper dig — tekniskt fel, starthjälp, punktering, låst dörr eller slut på bränsle. Bilen repareras på plats eller bogseras till närmaste Mekonomen-verkstad.",
      "fin.btn":"Fråga om finansiering",
      "cmp.kicker":"Varför ASAP?","cmp.h2":"Märkesverkstadens kvalitet — utan märkespriset","cmp.p":"Vi använder hållbara kvalitetsdelar — aldrig de billigaste alternativen. Därför kan vi ge ordentlig garanti på arbete och delar.",
      "cmp.th1":"Egenskap","cmp.th3":"Märkesverkstad","yes":"Ja","varies":"Varierar",
      "c1a":"Alla märken och modeller","c1c":"Endast eget märke","c2a":"Fabriksgarantin gäller","c3a":"Garanti på reservdelar","c3b":"3 år","c4a":"Garanti på arbetet","c4b":"12 månader",
      "c5a":"Digital servicebok","c6a":"Pris innan arbetet börjar","c6b":"Skriftlig uppskattning","c6c":"Ofta först på fakturan","c7a":"Delbetalning, 12 mån räntefritt","c7c":"Sällan","c8a":"Lånebil under servicen",
      "w1.t":"Alla märken, en verkstad","w1.p":"Du behöver inte åka till märkesverkstaden — vi servar och reparerar alla märken och modeller, även el- och hybridbilar.",
      "w2.t":"Transparent prissättning","w2.p":"En tydlig uppskattning i förväg och alla kostnader specificerade på fakturan. Vi följer AUNE:s reparationsvillkor — extra arbete avtalas alltid med dig först.",
      "w3.t":"Snabb genomströmning","w3.p":"Sex mekaniker och effektiv reservdelslogistik från Mekonomens nätverk — de flesta arbeten blir klara samma dag.",
      "w4.t":"Äkta kunnande","w4.p":"Vår verkstadschef är ingenjör med över 15 års erfarenhet i branschen. Våra mekaniker utbildar sig kontinuerligt i den nyaste tekniken.",
      "tires.kicker":"Däcktjänster","tires.h3":"Säsongen skiftar — byt däck i tid","tires.p":"Däckbyte, balansering och säker säsongsförvaring i vårt däckhotell. Samtidigt kontrollerar vi däckens skick och lufttryck.",
      "tires.l1":"✓ Däckbyte och balansering","tires.l2":"✓ Däckhotell — förvaring under rätt förhållanden","tires.l3":"✓ Däckreparationer och försäljning av nya däck","tires.btn":"Boka däckbyte",
      "about.kicker":"Om oss","about.h2":"Om oss – Mekonomen Hertonäs",
      "about.subtitle":"Professionell bilservice och reparationer i Helsingfors",
      "about.p1":"Mekonomen Hertonäs är en märkesoberoende verkstad i Helsingfors som erbjuder omfattande service och reparationer för personbilar och paketbilar.",
      "about.p2":"Vi kombinerar Mekonomens välkända verkstadskoncept, kvalitetsreservdelar och modern utrustning med vår starka tekniska kompetens. Det viktigaste för oss är att ge våra kunder pålitlig service, hög kvalitet på arbetet och en tydlig bild av bilens service- och reparationsbehov.",
      "about.p3":"Vår verksamhet bygger på lång erfarenhet från bilbranschen, kunnig personal och kontinuerlig utveckling av vår tekniska kompetens.",
      "about.tagline":"Mekonomen Hertonäs – För din bil, med yrkesskicklighet.",
      "about.services":"Mångsidig bilservice och reparationer",
      "about.service1":"Ordinarie service och årsservice","about.service2":"Motorreparationer och motordiagnostik","about.service3":"Service och reparationer av växellådor","about.service4":"El- och elektronikfel","about.service5":"Feldiagnostik och programmering av styrenheter","about.service6":"Service och reparationer av bromsar","about.service7":"Kamrems- och kamkedjearbeten","about.service8":"AC-service","about.service9":"Däcktjänster och däckhotell","about.service10":"Service och byte av partikelfilter (DPF)","about.service11":"Diagnostik och batteritestning för el- och hybridbilar","about.service12":"Besiktningskontroller och besiktningsreparationer",
      "about.closing":"Vi betjänar våra kunder med yrkesskicklighet och ser till att bilen förblir säker och driftsäker år efter år.",
      "am1":"Lånebil","am2":"Däckhotell","am3":"Besiktningstjänst","am4":"Kaffe & Wi-Fi","am5":"Väntrum","am6":"Betjäning även på engelska","am7":"Företags- & leasingkunder",
      "brands.p":"Vi servar bland annat dessa märken — och alla andra också",
      "faq.kicker":"Vanliga frågor","faq.h2":"Frågor om service och garanti",
      "q1":"Gäller bilens fabriksgaranti om jag servar den hos er?","a1":"Ja, det gör den. Vi utför alltid service och reparationer enligt tillverkarens anvisningar och serviceprogram och använder originaldelar eller delar av motsvarande kvalitet. Vi stämplar eller registrerar din servicebok (även den digitala) efter varje service.",
      "q2":"Vilken garanti får jag på arbete och delar?","a2":"Reservdelar från Mekonomen har 3 års garanti och vårt arbete 12 månaders garanti, om inget annat avtalats. Vi monterar inte delar som kunden själv tar med, eftersom vi inte kan garantera deras kvalitet.",
      "q3":"Hur vet jag priset i förväg?","a3":"För tjänster med fast pris (som ordinarie service, AC-service och däckbyte) ser du pris och lediga tider när du fyllt i bilens uppgifter i bokningen. För övriga reparationer får du en skriftlig kostnadsberäkning enligt AUNE-villkoren innan arbetet börjar — och alla kostnader specificerade på fakturan.",
      "q4":"Kan jag betala servicen i delar?","a4":"Ja. Med Mekonomen Finansiering får du 30–60 dagar utan avgifter och ränta, samt upp till 12 månader räntefritt. Du kan ansöka i vår verkstad, via sms eller online.",
      "q5":"Får jag en lånebil under servicen?","a5":"Ja, en lånebil står till ditt förfogande under service eller reparation, så att din resa kan fortsätta utan avbrott. Nämn det redan vid bokningen, så står bilen klar när du kommer. Vi erbjuder också däckhotell och flexibla arrangemang för företagskunder.",
      "q6":"Servar ni el- och hybridbilar samt leasingbilar?","a6":"Vi servar och reparerar alla drivlinor — även el- och hybridbilar. Vi betjänar också företags- och leasingkunder; service för Ayvens- och NF Fleet-leasingbilar bokas via leasingbolagens egna bokningskanaler.",
      "contact.kicker":"Kontakt","contact.h2":"Du hittar oss i Hertonäs","contact.p":"Sahaajankatu 39, alldeles nära Hertonäs metrostation. Ring, skicka ett WhatsApp-meddelande eller kom förbi — vi svarar snabbt.",
      "cc.dir":"Vägbeskrivning & karta →","cc.phone":"Telefon","cc.wa":"· även på WhatsApp","cc.email":"E-post","cc.callnow":"Ring nu","cc.hours":"Öppettider",
      "d1":"Måndag","d2":"Tisdag","d3":"Onsdag","d4":"Torsdag","d5":"Fredag","d6":"Lördag","d7":"Söndag","closed.word":"Stängt",
      "cc.note":"Något brådskande utanför öppettiderna? Mekonomen Tieturva hjälper på vägen dygnet runt.",
      "loc.tag1":"Huvudverkstad","loc.tag2":"Systerverkstad",
      "loc1.p":"Sahaajankatu 39, 00880 Helsingfors<br />040 460 8554 · Mån–Fre 8.00–17.00",
      "loc2.p":"ASAP Autohuoltos första verkstad, grundad 2019. Samma tjänster och garantier i Egentliga Finland.",
      "loc3.p":"Vår tredje verkstad i Åboregionen — service och reparationer för alla märken.",
      "map.kicker":"Karta","map.h2":"Verkstaden på kartan","map.p":"Sahaajankatu 39, 00880 Helsingfors — i Hertonäs industriområde, bredvid metrostationen och Österleden.",
      "map.dir":"Vägbeskrivning","map.alt":"Karta: ASAP Autohuolto, Sahaajankatu 39, Hertonäs, Helsingfors",
      "foot.p":"Märkesoberoende bilservice och verkstad i Hertonäs. En del av Mekonomen-kedjan — Nordens största verkstadskedja. Vi servar och reparerar alla märken, med bibehållen fabriksgaranti.",
      "fl1":"Ordinarie service","fl2":"Årsservice & oljebyte","fl3":"Bromsar & chassi","fl4":"Besiktningstjänst","fl5":"AC-service","fl6":"Däck & däckhotell",
      "foot.hours":"Mån–Fre 8.00–17.00","foot.copy":"ASAP Autohuolto Oy · FO-nummer 3479958-6 · Helsingfors","foot.tag":"Ny profil: AutoFit → Mekonomen Bilservice","result.default":"Din serviceförfrågan är klar","alt.workshop":"En bil på lyft i ASAP Autohuoltos verkstadshall under en kontroll","alt.tires":"En mekaniker bär ett bildäck vid ett däckbyte i verkstaden","alt.brakes":"En mekanikers händer monterar en ny bromsskiva på en bil","map.aria":"Karta: ASAP Autohuolto, Sahaajankatu 39, Helsingfors"
    },
    services: {
      maaraaikaishuolto:{label:"Ordinarie service", est:"Priset visas med registreringsnumret i bokningen — servicen följer tillverkarens program och serviceboken stämplas."},
      vuosihuolto:{label:"Årsservice / oljebyte", est:"<b>från 99 €</b> — årsservice inklusive oljebyte. Det exakta priset bekräftas för din bil innan arbetet."},
      jarrut:{label:"Bromsar & chassi", est:"Du får en skriftlig kostnadsberäkning efter kontrollen, innan arbetet börjar — inga överraskningar på fakturan."},
      katsastus:{label:"Besiktning & besiktningsreparationer", est:"<b>69 €</b> — komplett besiktningstjänst. Eventuella reparationer uppskattas separat innan arbetet."},
      moottori:{label:"Motor, diagnostik & felsökning", est:"Felet lokaliseras med diagnostik, varefter du får en exakt kostnadsberäkning för reparationen."},
      ilmastointi:{label:"AC-service", est:"<b>från 29 €</b> — AC-service. Gäller R134a-system; R1234yf prissätts för din bil."},
      renkaat:{label:"Däckbyte / däckhotell", est:"Säsongspriset bekräftas vid bokningen — berätta i övriga uppgifter om du också behöver förvaring."},
      jakopaa:{label:"Kamremsservice", est:"Priset beror på bilmodellen — du får en uppskattning med registreringsnumret innan bokningen bekräftas."},
      muu:{label:"Annan service eller reparation", est:"Beskriv behovet i övriga uppgifter, så bedömer vi arbete och pris och återkommer till dig."}
    }
  }
  };

  var curLang = "fi";
  var menuToggle = document.getElementById("menuToggle");
  var mobileMenu = document.getElementById("mobileMenu");
  function setMobileMenuOpen(isOpen: boolean){
    if(!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuToggle.setAttribute("aria-label", I18N[curLang].dict[isOpen ? "menu.close" : "menu.open"]);
    mobileMenu.hidden = !isOpen;
  }
  if(menuToggle && mobileMenu){
    menuToggle.addEventListener("click", function(){
      setMobileMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });
    mobileMenu.querySelectorAll("a").forEach(function(link){
      link.addEventListener("click", function(){ setMobileMenuOpen(false); });
    });
    document.addEventListener("keydown", function(event){
      if(event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true"){
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ---------- opening status (Europe/Helsinki) ---------- */
  function helsinkiNow(){
    try{
      var parts = new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date());
      var wd="", hh=0, mm=0;
      parts.forEach(function(p){
        if(p.type==="weekday") wd=p.value;
        if(p.type==="hour") hh=parseInt(p.value,10)%24;
        if(p.type==="minute") mm=parseInt(p.value,10);
      });
      var map={Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6,Sun:0};
      return {day:map[wd], mins:hh*60+mm};
    }catch(e){
      var d=new Date(); return {day:d.getDay(), mins:d.getHours()*60+d.getMinutes()};
    }
  }
  var now = helsinkiNow();
  var isOpen = now.day>=1 && now.day<=5 && now.mins>=480 && now.mins<960;
  var isClosingSoon = now.day>=1 && now.day<=5 && now.mins>=960 && now.mins<1020;

  function renderStatus(){
    var S = I18N[curLang].status;
    var status = isOpen ? "open" : (isClosingSoon ? "closing" : "closed");
    var msg = status==="open" ? S.open : (status==="closing" ? S.closing : (now.day>=1 && now.day<=5 && now.mins<480 ? S.later : S.next));
    ["openDot","openDot2"].forEach(function(id){
      var el=document.getElementById(id);
      if(el){
        el.classList.remove("open","closing","closed");
        el.classList.add(status);
      }
    });
    var ot=document.getElementById("openText"); if(ot) ot.textContent = status==="open" ? S.topOpen : (status==="closing" ? S.topClosing : S.topClosed);
    var ot2=document.getElementById("openText2"); if(ot2) ot2.textContent = msg + ".";
    document.documentElement.style.setProperty("--today", '" • ' + S.today + '"');
  }
  var rows=document.querySelectorAll("#hoursTable tr");
  rows.forEach(function(r){ if(parseInt(r.getAttribute("data-days"),10)===now.day) r.classList.add("today"); });

  /* ---------- language switching ---------- */
  function applyLang(lang){
    if(!I18N[lang]) lang="fi";
    curLang=lang;
    var L=I18N[lang];
    document.documentElement.lang=lang;
    document.title=L.title;
    function setMeta(selector: string, value: string){
      var meta=document.querySelector(selector);
      if(meta instanceof HTMLMetaElement) meta.content=value;
    }
    setMeta('meta[name="description"]',L.meta);
    setMeta('meta[property="og:title"]',L.title);
    setMeta('meta[property="og:description"]',L.meta);
    setMeta('meta[name="twitter:title"]',L.title);
    setMeta('meta[name="twitter:description"]',L.meta);
    setMeta('meta[property="og:image:alt"]',L.dict["alt.workshop"]);
    setMeta('meta[name="twitter:image:alt"]',L.dict["alt.workshop"]);
    setMeta('meta[property="og:locale"]',lang==="fi"?"fi_FI":lang==="en"?"en_GB":"sv_SE");
    var localizedUrl=new URL("https://dhif216.github.io/asap.2026/");
    localizedUrl.searchParams.set("lang",lang);
    var canonical=document.querySelector('link[rel="canonical"]');
    if(canonical instanceof HTMLLinkElement) canonical.href=localizedUrl.href;
    setMeta('meta[property="og:url"]',localizedUrl.href);
    var browserUrl=new URL(window.location.href);
    browserUrl.searchParams.set("lang",lang);
    window.history.replaceState(null,"",browserUrl);
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var v=L.dict[el.getAttribute("data-i18n")];
      if(v!=null) el.innerHTML=v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
      var v=L.dict[el.getAttribute("data-i18n-ph")];
      if(v!=null) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function(el){
      var v=L.dict[el.getAttribute("data-i18n-alt")];
      if(v!=null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function(el){
      var v=L.dict[el.getAttribute("data-i18n-aria")];
      if(v!=null) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll(".lang-switch button").forEach(function(b){
      b.setAttribute("aria-pressed", b.getAttribute("data-lang")===lang ? "true" : "false");
    });
    if(menuToggle) setMobileMenuOpen(menuToggle.getAttribute("aria-expanded") === "true");
    renderStatus();
  }
  document.querySelectorAll(".lang-switch button").forEach(function(b){
    b.addEventListener("click", function(){ applyLang(b.getAttribute("data-lang")); });
  });

  /* ---------- hero photo carousel ---------- */
  (function(){
    var slides=document.querySelectorAll("#carousel .slide");
    var dotsBox=document.getElementById("carDots");
    if(!slides.length || !dotsBox) return;
    var idx=0, timer=null;
    var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var car=document.getElementById("carousel");
    var shownIdx=0;
    var transitionLayer=null;
    var transitionTimer=null;
    slides.forEach(function(_, i){
      var b=document.createElement("button");
      b.type="button";
      b.setAttribute("aria-label", String(i+1)+" / "+slides.length);
      if(i===0) b.setAttribute("aria-current","true");
      b.addEventListener("click", function(){ go(i); restart(); });
      dotsBox.appendChild(b);
    });
    var dots=dotsBox.querySelectorAll("button");
    function go(n){
      idx=(n+slides.length)%slides.length;
      dots.forEach(function(d,i){
        if(i===idx) d.setAttribute("aria-current","true"); else d.removeAttribute("aria-current");
      });
      if(transitionTimer!==null) window.clearTimeout(transitionTimer);
      if(transitionLayer){ transitionLayer.remove(); transitionLayer=null; }
      var nextImage=slides[idx].querySelector("img");
      if(reduced || idx===shownIdx || !(nextImage instanceof HTMLImageElement) || !nextImage.naturalWidth || !car.clientWidth || !car.clientHeight){
        slides.forEach(function(sl,i){ sl.classList.toggle("on", i===idx); });
        shownIdx=idx;
        transitionTimer=null;
        return;
      }

      var columns=Math.min(32,Math.max(6,Math.ceil(car.clientWidth/48)));
      var rows=Math.min(16,Math.max(4,Math.ceil(car.clientHeight/48)));
      var tileWidth=car.clientWidth/columns;
      var tileHeight=car.clientHeight/rows;
      var centerColumn=(columns-1)/2;
      var centerRow=(rows-1)/2;
      var nearestDistance=Math.sqrt((columns%2===0?0.5:0)**2+(rows%2===0?0.5:0)**2);
      var farthestDistance=Math.sqrt(Math.max(centerColumn,columns-1-centerColumn)**2+Math.max(centerRow,rows-1-centerRow)**2);
      var coverScale=Math.max(car.clientWidth/nextImage.naturalWidth,car.clientHeight/nextImage.naturalHeight);
      var imageWidth=nextImage.naturalWidth*coverScale;
      var imageHeight=nextImage.naturalHeight*coverScale;
      var cropX=(imageWidth-car.clientWidth)/2;
      var cropY=(imageHeight-car.clientHeight)/2;
      var layer=document.createElement("div");
      layer.className="carousel-tile-layer";
      layer.setAttribute("aria-hidden","true");
      layer.style.gridTemplateColumns="repeat("+columns+", minmax(0, 1fr))";
      layer.style.gridTemplateRows="repeat("+rows+", minmax(0, 1fr))";
      for(var row=0;row<rows;row++){
        for(var col=0;col<columns;col++){
          var tile=document.createElement("div");
          tile.className="carousel-tile";
          tile.style.backgroundImage='url("'+nextImage.src+'")';
          tile.style.backgroundSize=imageWidth+"px "+imageHeight+"px";
          tile.style.backgroundPosition="-"+(cropX+col*tileWidth)+"px -"+(cropY+row*tileHeight)+"px";
          var distance=Math.sqrt((col-centerColumn)**2+(row-centerRow)**2);
          var waveProgress=(distance-nearestDistance)/(farthestDistance-nearestDistance);
          tile.style.animationDelay=Math.round(Math.min(1,Math.max(0,waveProgress))*520)+"ms";
          layer.appendChild(tile);
        }
      }
      car.appendChild(layer);
      transitionLayer=layer;
      var targetIdx=idx;
      var animationTime=940;
      var remainingTiles=columns*rows;
      function finishTransition(){
        if(transitionTimer!==null) window.clearTimeout(transitionTimer);
        slides.forEach(function(sl,i){ sl.classList.toggle("on", i===targetIdx); });
        shownIdx=targetIdx;
        layer.remove();
        if(transitionLayer===layer) transitionLayer=null;
        transitionTimer=null;
      }
      layer.addEventListener("animationend",function(){
        remainingTiles--;
        if(remainingTiles===0) finishTransition();
      });
      transitionTimer=window.setTimeout(finishTransition,animationTime+120);
    }
    function restart(){
      if(timer) clearInterval(timer);
      if(!reduced) timer=setInterval(function(){ go(idx+1); }, 6000);
    }
    var prev=document.getElementById("carPrev"), next=document.getElementById("carNext");
    if(prev) prev.addEventListener("click", function(){ go(idx-1); restart(); });
    if(next) next.addEventListener("click", function(){ go(idx+1); restart(); });
    car.addEventListener("mouseenter", function(){ if(timer) clearInterval(timer); });
    car.addEventListener("mouseleave", restart);
    restart();
  })();

  /* ---------- service filter ---------- */
  var filterBtns=document.querySelectorAll(".filters button");
  var cards=document.querySelectorAll("#svcGrid .svc");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click",function(){
      filterBtns.forEach(function(b){ b.setAttribute("aria-pressed","false"); });
      btn.setAttribute("aria-pressed","true");
      var f=btn.getAttribute("data-filter");
      cards.forEach(function(c){
        var show = f==="all" || (c.getAttribute("data-cat")||"").split(" ").indexOf(f)>-1;
        c.classList.toggle("hide", !show);
      });
    });
  });

  /* ---------- map ---------- */
  var PLACE={label:"ASAP Autohuolto", venue:"ASAP Autohuolto — Mekonomen Herttoniemi", address:"Sahaajankatu 39", locality:"Helsinki", region:"Uusimaa", country:"Finland", lat:60.20493, lng:25.05118, source:"geocoded"};
  function showMapFallback(){
    var m=document.getElementById("shopMap");
    var fb=document.getElementById("mapFallback");
    if(m) m.style.display="none";
    if(fb) fb.classList.add("show");
  }
  try{
    if(window.MapHelpers){
      var dirUrl=MapHelpers.mapsDirectionsUrl(PLACE);
      if(dirUrl){
        var dl=document.getElementById("dirLink"); if(dl) getAnchor("dirLink").href=dirUrl;
        var fbA=document.getElementById("mapFallback"); if(fbA) getAnchor("mapFallback").href=dirUrl;
      }
      if(window.HatchMaps){
        MapHelpers.mountMap(document.getElementById("shopMap"), {places:[PLACE], baseStyle:"light"}, showMapFallback);
      }else{
        showMapFallback();
      }
    }else{
      showMapFallback();
    }
  }catch(e){
    showMapFallback();
  }

  document.getElementById("year").textContent=String(new Date().getFullYear());

  /* ---------- cookie / privacy consent ---------- */
  var cookieBanner=document.getElementById("cookieBanner");
  var cookieAccept=document.getElementById("cookieAccept");
  var cookieNecessary=document.getElementById("cookieNecessary");
  var cookieSettings=document.getElementById("cookieSettings");
  var cookieKey="asap_cookie_consent";

  function saveCookieChoice(choice: "accepted" | "necessary"){
    try{ localStorage.setItem(cookieKey, choice); }catch(e){}
    if(cookieBanner) cookieBanner.hidden=true;
  }
  var savedCookieChoice="";
  try{ savedCookieChoice=localStorage.getItem(cookieKey)||""; }catch(e){}
  if(cookieBanner && !savedCookieChoice) cookieBanner.hidden=false;
  if(cookieAccept) cookieAccept.addEventListener("click",function(){ saveCookieChoice("accepted"); });
  if(cookieNecessary) cookieNecessary.addEventListener("click",function(){ saveCookieChoice("necessary"); });
  if(cookieSettings) cookieSettings.addEventListener("click",function(){
    if(cookieBanner){
      cookieBanner.hidden=false;
      cookieAccept && cookieAccept.focus();
    }
  });

  /* ---------- initial language (browser hint, Finnish default) ---------- */
  var navLang=(navigator.language||"fi").toLowerCase();
  var requestedLang=new URLSearchParams(window.location.search).get("lang");
  applyLang(requestedLang==="fi"||requestedLang==="en"||requestedLang==="sv" ? requestedLang : navLang.indexOf("en")===0 ? "en" : navLang.indexOf("sv")===0 ? "sv" : "fi");
})();
