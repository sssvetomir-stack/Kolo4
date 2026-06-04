(() => {
  const localeMap = { ru: "ru-RU", uk: "uk-UA", en: "en-CH", fr: "fr-CH", de: "de-CH", it: "it-CH" };
  const translations = {
    "Кооператив «Коло» | Возможности через сотрудничество": ["Кооператив «Коло» | Можливості через співпрацю", "Coopérative «Kolo» | Des opportunités par la coopération", "Genossenschaft «Kolo» | Chancen durch Zusammenarbeit", "Cooperativa «Kolo» | Opportunità attraverso la collaborazione"],
    "Язык": ["Мова", "Langue", "Sprache", "Lingua"],
    "Язык сайта": ["Мова сайту", "Langue du site", "Sprache der Website", "Lingua del sito"],
    "Основная навигация": ["Основна навігація", "Navigation principale", "Hauptnavigation", "Navigazione principale"],
    "О кооперативе": ["Про кооператив", "La coopérative", "Über die Genossenschaft", "La cooperativa"],
    "Членство": ["Членство", "Adhésion", "Mitgliedschaft", "Adesione"],
    "Управление": ["Управління", "Gouvernance", "Verwaltung", "Governance"],
    "Голосование": ["Голосування", "Vote", "Abstimmung", "Votazione"],
    "Общение": ["Спілкування", "Communauté", "Austausch", "Comunità"],
    "Новости": ["Новини", "Actualités", "Neuigkeiten", "Notizie"],
    "Торгово-промышленный и социальный кооператив": ["Торгово-промисловий і соціальний кооператив", "Coopérative commerciale, industrielle et sociale", "Handels-, Industrie- und Sozialgenossenschaft", "Cooperativa commerciale, industriale e sociale"],
    "Торгово-промышленный и социальный кооператив «Коло»": ["Торгово-промисловий і соціальний кооператив «Коло»", "Coopérative commerciale, industrielle et sociale «Kolo»", "Handels-, Industrie- und Sozialgenossenschaft «Kolo»", "Cooperativa commerciale, industriale e sociale «Kolo»"],
    "«Коло» объединяет таланты в Швейцарии": ["«Коло» об'єднує таланти у Швейцарії", "«Kolo» réunit les talents en Suisse", "«Kolo» vereint Talente in der Schweiz", "«Kolo» unisce i talenti in Svizzera"],
    "Совместное производство, честная торговля, обучение и социальные проекты для профессиональной интеграции переселенцев. Каждый член участвует в управлении по принципу «один член — один голос».": ["Спільне виробництво, чесна торгівля, навчання та соціальні проєкти для професійної інтеграції переселенців. Кожен член бере участь в управлінні за принципом «один член — один голос».", "Production commune, commerce équitable, formation et projets sociaux pour l’intégration professionnelle des personnes déplacées. Chaque membre participe selon le principe «une personne, une voix».", "Gemeinsame Produktion, fairer Handel, Bildung und soziale Projekte zur beruflichen Integration von Zugewanderten. Jedes Mitglied entscheidet nach dem Prinzip «ein Mitglied, eine Stimme».", "Produzione condivisa, commercio equo, formazione e progetti sociali per l’integrazione professionale delle persone trasferite. Ogni socio partecipa secondo il principio «un socio, un voto»."],
    "зарегистрированных участников кооператива": ["зареєстрованих учасників кооперативу", "membres inscrits de la coopérative", "registrierte Mitglieder der Genossenschaft", "membri registrati della cooperativa"],
    "Стать членом": ["Стати членом", "Devenir membre", "Mitglied werden", "Diventare socio"],
    "Как работает «Коло»": ["Як працює «Коло»", "Comment fonctionne «Kolo»", "So funktioniert «Kolo»", "Come funziona «Kolo»"],
    "членские и партнерские взносы": ["членські та партнерські внески", "cotisations des membres et partenaires", "Mitglieds- und Partnerbeiträge", "contributi di soci e partner"],
    "профилей участников": ["профілів учасників", "profils de membres", "Mitgliederprofile", "profili dei membri"],
    "активных участников проектов": ["активних учасників проєктів", "membres actifs dans les projets", "aktive Projektmitglieder", "membri attivi nei progetti"],
    "возвращено при прекращении участия": ["повернуто при припиненні участі", "remboursés lors d’un départ", "bei Austritt zurückerstattet", "rimborsati alla cessazione"],
    "реализованных проектов": ["реалізованих проєктів", "projets réalisés", "realisierte Projekte", "progetti realizzati"],
    "Социальная экономика": ["Соціальна економіка", "Économie sociale", "Sozialwirtschaft", "Economia sociale"],
    "Создаем работу и возможности вместе": ["Разом створюємо роботу та можливості", "Créons ensemble des emplois et des opportunités", "Gemeinsam Arbeit und Chancen schaffen", "Creiamo insieme lavoro e opportunità"],
    "Кооператив помогает участникам раскрывать профессиональные и творческие способности, находить партнеров, производить и продавать товары и услуги.": ["Кооператив допомагає учасникам розкривати професійні й творчі здібності, знаходити партнерів, виробляти та продавати товари й послуги.", "La coopérative aide ses membres à développer leurs compétences, trouver des partenaires, produire et vendre des biens et services.", "Die Genossenschaft hilft Mitgliedern, Fähigkeiten zu entfalten, Partner zu finden sowie Waren und Dienstleistungen anzubieten.", "La cooperativa aiuta i soci a sviluppare competenze, trovare partner, produrre e vendere beni e servizi."],
    "Интеграция и работа": ["Інтеграція та робота", "Intégration et emploi", "Integration und Arbeit", "Integrazione e lavoro"],
    "Рабочие места, языковая поддержка, обучение и профессиональные связи в Швейцарии.": ["Робочі місця, мовна підтримка, навчання та професійні зв'язки у Швейцарії.", "Emplois, soutien linguistique, formation et réseaux professionnels en Suisse.", "Arbeitsplätze, Sprachförderung, Bildung und berufliche Netzwerke in der Schweiz.", "Lavoro, supporto linguistico, formazione e reti professionali in Svizzera."],
    "Производство и торговля": ["Виробництво та торгівля", "Production et commerce", "Produktion und Handel", "Produzione e commercio"],
    "Совместный бренд, ярмарки, маркетинг и каналы сбыта продукции членов кооператива.": ["Спільний бренд, ярмарки, маркетинг і канали збуту продукції членів кооперативу.", "Marque commune, foires, marketing et canaux de vente pour les produits des membres.", "Gemeinsame Marke, Messen, Marketing und Vertriebskanäle für Produkte der Mitglieder.", "Marchio comune, fiere, marketing e canali di vendita per i prodotti dei soci."],
    "Фонд талантов": ["Фонд талантів", "Fonds des talents", "Talentfonds", "Fondo talenti"],
    "Микрогранты до 3 000 CHF, беспроцентные займы и консультации для новых проектов.": ["Мікрогранти до 3 000 CHF, безвідсоткові позики та консультації для нових проєктів.", "Micro-subventions jusqu’à 3 000 CHF, prêts sans intérêt et conseils pour de nouveaux projets.", "Mikrozuschüsse bis 3 000 CHF, zinslose Darlehen und Beratung für neue Projekte.", "Micro-sovvenzioni fino a 3 000 CHF, prestiti senza interessi e consulenza per nuovi progetti."],
    "Демократическое управление": ["Демократичне управління", "Gouvernance démocratique", "Demokratische Führung", "Gestione democratica"],
    "Общее собрание, представители секторов, открытые решения и финансовый контроль.": ["Загальні збори, представники секторів, відкриті рішення та фінансовий контроль.", "Assemblée générale, représentants sectoriels, décisions ouvertes et contrôle financier.", "Generalversammlung, Sektorvertretung, transparente Entscheidungen und Finanzkontrolle.", "Assemblea generale, rappresentanti dei settori, decisioni aperte e controllo finanziario."],
    "Торговля": ["Торгівля", "Commerce", "Handel", "Commercio"],
    "Ремесла": ["Ремесла", "Artisanat", "Handwerk", "Artigianato"],
    "Фермерство": ["Фермерство", "Agriculture", "Landwirtschaft", "Agricoltura"],
    "Культура": ["Культура", "Culture", "Kultur", "Cultura"],
    "Образование": ["Освіта", "Éducation", "Bildung", "Istruzione"],
    "Технологии": ["Технології", "Technologies", "Technologie", "Tecnologie"],
    "Вступление и поддержка": ["Вступ і підтримка", "Adhésion et soutien", "Beitritt und Unterstützung", "Adesione e sostegno"],
    "Выберите формат участия": ["Оберіть формат участі", "Choisissez votre forme de participation", "Wählen Sie Ihre Teilnahmeform", "Scegliete la forma di partecipazione"],
    "Поддержать кооператив": ["Підтримати кооператив", "Soutenir la coopérative", "Genossenschaft unterstützen", "Sostenere la cooperativa"],
    "от 100 CHF": ["від 100 CHF", "dès 100 CHF", "ab 100 CHF", "da 100 CHF"],
    "Взнос сторонника без оформления членства и права голоса.": ["Внесок прихильника без членства та права голосу.", "Contribution de soutien sans adhésion ni droit de vote.", "Unterstützungsbeitrag ohne Mitgliedschaft und Stimmrecht.", "Contributo di sostegno senza adesione né diritto di voto."],
    "Заявление, профиль участника, доступ к программам и один голос.": ["Заява, профіль учасника, доступ до програм і один голос.", "Demande, profil, accès aux programmes et une voix.", "Antrag, Mitgliederprofil, Programmzugang und eine Stimme.", "Domanda, profilo, accesso ai programmi e un voto."],
    "Активный участник": ["Активний учасник", "Membre actif", "Aktives Mitglied", "Socio attivo"],
    "Членство, видео-визитка и участие в проектах или выборах сектора.": ["Членство, відео-візитка та участь у проєктах або виборах сектору.", "Adhésion, vidéo de présentation et participation aux projets ou élections sectorielles.", "Mitgliedschaft, Vorstellungsvideo und Teilnahme an Projekten oder Sektorwahlen.", "Adesione, video-presentazione e partecipazione a progetti o elezioni di settore."],
    "Заявление на участие": ["Заява на участь", "Demande de participation", "Teilnahmeantrag", "Domanda di partecipazione"],
    "Зарегистрироваться через Google": ["Зареєструватися через Google", "S’inscrire avec Google", "Mit Google registrieren", "Registrarsi con Google"],
    "или заполните форму": ["або заповніть форму", "ou remplissez le formulaire", "oder Formular ausfüllen", "oppure compilate il modulo"],
    "Имя и фамилия": ["Ім'я та прізвище", "Prénom et nom", "Vor- und Nachname", "Nome e cognome"],
    "Кантон": ["Кантон", "Canton", "Kanton", "Cantone"],
    "Направление кооператива": ["Напрям кооперативу", "Secteur de la coopérative", "Bereich der Genossenschaft", "Settore della cooperativa"],
    "Сумма, CHF": ["Сума, CHF", "Montant, CHF", "Betrag, CHF", "Importo, CHF"],
    "Цели и необходимая поддержка": ["Цілі та необхідна підтримка", "Objectifs et soutien nécessaire", "Ziele und benötigte Unterstützung", "Obiettivi e sostegno necessario"],
    "Компетенции и предложение": ["Компетенції та пропозиція", "Compétences et proposition", "Kompetenzen und Angebot", "Competenze e proposta"],
    "Ссылка на видео-визитку": ["Посилання на відео-візитку", "Lien vers la vidéo de présentation", "Link zum Vorstellungsvideo", "Link al video di presentazione"],
    "Принимаю Статут, кооперативные принципы и условия прекращения участия.": ["Приймаю Статут, кооперативні принципи та умови припинення участі.", "J’accepte les statuts, les principes coopératifs et les conditions de départ.", "Ich akzeptiere die Statuten, die genossenschaftlichen Grundsätze und die Austrittsbedingungen.", "Accetto lo statuto, i principi cooperativi e le condizioni di cessazione."],
    "Подать заявление и внести взнос": ["Подати заяву та внести внесок", "Envoyer la demande et verser la contribution", "Antrag einreichen und Beitrag zahlen", "Inviare la domanda e versare il contributo"],
    "Последний ID участника": ["Останній ID учасника", "Dernier ID de membre", "Letzte Mitglieder-ID", "Ultimo ID membro"],
    "Члены кооператива получают уникальный ID для доступа к голосованиям, отчетам и программам поддержки.": ["Члени кооперативу отримують унікальний ID для доступу до голосувань, звітів і програм підтримки.", "Les membres reçoivent un ID unique donnant accès aux votes, rapports et programmes de soutien.", "Mitglieder erhalten eine eindeutige ID für Abstimmungen, Berichte und Förderprogramme.", "I soci ricevono un ID univoco per votazioni, rapporti e programmi di sostegno."],
    "Прекращение участия": ["Припинення участі", "Fin de participation", "Beendigung der Teilnahme", "Cessazione della partecipazione"],
    "ID участника": ["ID учасника", "ID du membre", "Mitglieder-ID", "ID membro"],
    "Причина": ["Причина", "Motif", "Grund", "Motivo"],
    "Не соблюдены условия сотрудничества": ["Не дотримано умов співпраці", "Conditions de coopération non respectées", "Kooperationsbedingungen nicht eingehalten", "Condizioni di collaborazione non rispettate"],
    "Запрос участника": ["Запит учасника", "Demande du membre", "Antrag des Mitglieds", "Richiesta del socio"],
    "Ошибка платежа": ["Помилка платежу", "Erreur de paiement", "Zahlungsfehler", "Errore di pagamento"],
    "Прекратить участие и оформить возврат": ["Припинити участь та оформити повернення", "Mettre fin à la participation et rembourser", "Teilnahme beenden und Rückzahlung veranlassen", "Terminare la partecipazione e richiedere il rimborso"],
    "Прозрачное управление": ["Прозоре управління", "Gouvernance transparente", "Transparente Führung", "Gestione trasparente"],
    "Члены определяют развитие кооператива": ["Члени визначають розвиток кооперативу", "Les membres définissent l’avenir de la coopérative", "Mitglieder bestimmen die Entwicklung", "I soci definiscono lo sviluppo"],
    "Общее собрание": ["Загальні збори", "Assemblée générale", "Generalversammlung", "Assemblea generale"],
    "Совет представителей": ["Рада представників", "Conseil des représentants", "Vertreterrat", "Consiglio dei rappresentanti"],
    "Правление": ["Правління", "Direction", "Vorstand", "Direzione"],
    "Ревизионная комиссия": ["Ревізійна комісія", "Commission de révision", "Revisionskommission", "Commissione di revisione"],
    "развитие кооператива": ["розвиток кооперативу", "développement de la coopérative", "Entwicklung der Genossenschaft", "sviluppo della cooperativa"],
    "Фонд поддержки талантов": ["Фонд підтримки талантів", "Fonds de soutien aux talents", "Talentförderfonds", "Fondo di sostegno ai talenti"],
    "резервный фонд": ["резервний фонд", "fonds de réserve", "Reservefonds", "fondo di riserva"],
    "распределение членам по решению собрания": ["розподіл членам за рішенням зборів", "distribution aux membres sur décision de l’assemblée", "Verteilung an Mitglieder nach Beschluss", "distribuzione ai soci su decisione dell’assemblea"],
    "Один член — один голос": ["Один член — один голос", "Une personne — une voix", "Ein Mitglied — eine Stimme", "Un socio — un voto"],
    "Участвуйте в решениях кооператива": ["Беріть участь у рішеннях кооперативу", "Participez aux décisions de la coopérative", "An Entscheidungen mitwirken", "Partecipate alle decisioni della cooperativa"],
    "Вход участника": ["Вхід учасника", "Connexion du membre", "Mitglieder-Anmeldung", "Accesso membro"],
    "Ваш ID": ["Ваш ID", "Votre ID", "Ihre ID", "Il vostro ID"],
    "Авторизоваться": ["Увійти", "Se connecter", "Anmelden", "Accedere"],
    "Статус: не авторизован.": ["Статус: не авторизовано.", "Statut : non connecté.", "Status: nicht angemeldet.", "Stato: accesso non effettuato."],
    "Текущее голосование": ["Поточне голосування", "Vote en cours", "Aktuelle Abstimmung", "Votazione in corso"],
    "Направить 20% годовой прибыли в Фонд поддержки талантов?": ["Спрямувати 20% річного прибутку до Фонду підтримки талантів?", "Affecter 20 % du bénéfice annuel au Fonds de soutien aux talents ?", "20 % des Jahresgewinns dem Talentförderfonds zuweisen?", "Destinare il 20% dell’utile annuale al Fondo di sostegno ai talenti?"],
    "Да": ["Так", "Oui", "Ja", "Sì"],
    "Нет": ["Ні", "Non", "Nein", "No"],
    "Не компетентен": ["Не компетентний", "Sans avis", "Keine Einschätzung", "Non competente"],
    "Коммуникация": ["Комунікація", "Communication", "Kommunikation", "Comunicazione"],
    "Площадка для общения и новых тем": ["Майданчик для спілкування та нових тем", "Espace d’échange et de nouvelles idées", "Plattform für Austausch und neue Themen", "Spazio per il dialogo e nuovi temi"],
    "Предложить тему или проект": ["Запропонувати тему або проєкт", "Proposer un sujet ou un projet", "Thema oder Projekt vorschlagen", "Proporre un tema o progetto"],
    "Название": ["Назва", "Titre", "Titel", "Titolo"],
    "Категория": ["Категорія", "Catégorie", "Kategorie", "Categoria"],
    "Совместный проект": ["Спільний проєкт", "Projet commun", "Gemeinschaftsprojekt", "Progetto comune"],
    "Производство": ["Виробництво", "Production", "Produktion", "Produzione"],
    "Социальная программа": ["Соціальна програма", "Programme social", "Sozialprogramm", "Programma sociale"],
    "Сообщение": ["Повідомлення", "Message", "Nachricht", "Messaggio"],
    "Опубликовать тему": ["Опублікувати тему", "Publier le sujet", "Thema veröffentlichen", "Pubblicare il tema"],
    "Темы сообщества": ["Теми спільноти", "Sujets de la communauté", "Themen der Gemeinschaft", "Temi della comunità"],
    "Бот-конструктор": ["Бот-конструктор", "Assistant de sondage", "Umfrage-Assistent", "Assistente per sondaggi"],
    "Опросы на разные темы": ["Опитування на різні теми", "Sondages sur divers sujets", "Umfragen zu verschiedenen Themen", "Sondaggi su temi diversi"],
    "Создать опрос": ["Створити опитування", "Créer un sondage", "Umfrage erstellen", "Creare un sondaggio"],
    "Вопрос": ["Питання", "Question", "Frage", "Domanda"],
    "Режим ответов": ["Режим відповідей", "Mode de réponse", "Antwortmodus", "Modalità di risposta"],
    "Ответы по контексту вопроса": ["Відповіді за контекстом питання", "Réponses adaptées au contexte", "Kontextbezogene Antworten", "Risposte in base al contesto"],
    "Собрать варианты": ["Створити варіанти", "Générer les options", "Optionen erstellen", "Generare le opzioni"],
    "Черновик опроса": ["Чернетка опитування", "Brouillon du sondage", "Umfrageentwurf", "Bozza del sondaggio"],
    "Введите вопрос, чтобы бот предложил варианты ответов.": ["Введіть питання, щоб бот запропонував варіанти відповідей.", "Saisissez une question pour générer des réponses.", "Geben Sie eine Frage ein, um Antworten vorzuschlagen.", "Inserite una domanda per generare le risposte."],
    "Медиа-мониторинг": ["Медіа-моніторинг", "Veille médiatique", "Medienmonitoring", "Monitoraggio dei media"],
    "Новости, общественный эффект и открытость": ["Новини, суспільний ефект і відкритість", "Actualités, impact social et transparence", "Nachrichten, gesellschaftliche Wirkung und Offenheit", "Notizie, impatto sociale e trasparenza"],
    "Социальный эффект в Швейцарии": ["Соціальний ефект у Швейцарії", "Impact social en Suisse", "Soziale Wirkung in der Schweiz", "Impatto sociale in Svizzera"],
    "Открытая отчетность": ["Відкрита звітність", "Rapports transparents", "Offene Berichterstattung", "Rendicontazione trasparente"],
    "Социальные сети и автопостинг": ["Соціальні мережі та автопостинг", "Réseaux sociaux et publication automatique", "Soziale Medien und automatische Beiträge", "Social media e pubblicazione automatica"],
    "Сформировать автопост": ["Створити автопост", "Générer une publication", "Beitrag erstellen", "Generare un post"],
    "Прототип цифровой платформы кооператива · юридические документы и платежи требуют проверки в Швейцарии": ["Прототип цифрової платформи кооперативу · юридичні документи та платежі потребують перевірки у Швейцарії", "Prototype de plateforme numérique · les documents juridiques et paiements doivent être vérifiés en Suisse", "Prototyp der digitalen Plattform · Rechtsdokumente und Zahlungen müssen in der Schweiz geprüft werden", "Prototipo della piattaforma digitale · documenti legali e pagamenti devono essere verificati in Svizzera"]
  };

  Object.assign(translations, {
    "Утверждает стратегию, бюджет, распределение прибыли и изменения Статута.": ["Затверджує стратегію, бюджет, розподіл прибутку та зміни до Статуту.", "Approuve la stratégie, le budget, la répartition des bénéfices et les statuts.", "Genehmigt Strategie, Budget, Gewinnverteilung und Statutenänderungen.", "Approva strategia, bilancio, distribuzione degli utili e statuto."],
    "Делегаты от направлений определяют приоритеты и контролируют Правление.": ["Делегати напрямів визначають пріоритети та контролюють Правління.", "Les délégués sectoriels fixent les priorités et contrôlent la direction.", "Bereichsdelegierte setzen Prioritäten und kontrollieren den Vorstand.", "I delegati dei settori definiscono le priorità e controllano la direzione."],
    "Организует текущую деятельность, проекты, сделки и партнерства.": ["Організовує поточну діяльність, проєкти, угоди та партнерства.", "Organise les activités courantes, projets, opérations et partenariats.", "Organisiert laufende Tätigkeiten, Projekte, Geschäfte und Partnerschaften.", "Organizza attività correnti, progetti, operazioni e partenariati."],
    "Проверяет финансовую отчетность и целевое использование средств.": ["Перевіряє фінансову звітність та цільове використання коштів.", "Contrôle les rapports financiers et l’utilisation ciblée des fonds.", "Prüft Finanzberichte und die zweckgebundene Mittelverwendung.", "Controlla i rapporti finanziari e l’uso mirato dei fondi."],
    "Пример распределения прибыли. Процентные доли ежегодно утверждаются органами управления кооператива.": ["Приклад розподілу прибутку. Частки щороку затверджують органи управління кооперативу.", "Exemple de répartition des bénéfices. Les pourcentages sont approuvés chaque année.", "Beispiel der Gewinnverteilung. Die Anteile werden jährlich genehmigt.", "Esempio di distribuzione degli utili. Le quote sono approvate ogni anno."],
    "Тон: осторожно-позитивный": ["Тон: обережно-позитивний", "Ton : prudemment positif", "Ton: vorsichtig positiv", "Tono: cautamente positivo"],
    "Тон: смешанный": ["Тон: змішаний", "Ton : mitigé", "Ton: gemischt", "Tono: misto"],
    "Количество созданных рабочих мест и запущенных проектов.": ["Кількість створених робочих місць і запущених проєктів.", "Nombre d’emplois créés et de projets lancés.", "Anzahl geschaffener Arbeitsplätze und gestarteter Projekte.", "Numero di posti di lavoro creati e progetti avviati."],
    "Результаты интеграционных и образовательных программ.": ["Результати інтеграційних та освітніх програм.", "Résultats des programmes d’intégration et de formation.", "Ergebnisse der Integrations- und Bildungsprogramme.", "Risultati dei programmi di integrazione e formazione."],
    "Истории участников повышают доверие к социальной экономике.": ["Історії учасників підвищують довіру до соціальної економіки.", "Les histoires des membres renforcent la confiance dans l’économie sociale.", "Geschichten der Mitglieder stärken das Vertrauen in die Sozialwirtschaft.", "Le storie dei soci rafforzano la fiducia nell’economia sociale."],
    "Ежеквартальные отчеты Правления о проектах и финансах.": ["Щоквартальні звіти Правління про проєкти та фінанси.", "Rapports trimestriels sur les projets et les finances.", "Quartalsberichte zu Projekten und Finanzen.", "Rapporti trimestrali su progetti e finanze."],
    "Отдельный открытый отчет Фонда поддержки талантов.": ["Окремий відкритий звіт Фонду підтримки талантів.", "Rapport public distinct du Fonds de soutien aux talents.", "Separater öffentlicher Bericht des Talentförderfonds.", "Rapporto pubblico separato del Fondo di sostegno ai talenti."],
    "Ежегодный отчет после проверки Ревизионной комиссией.": ["Щорічний звіт після перевірки Ревізійною комісією.", "Rapport annuel après contrôle par la commission de révision.", "Jahresbericht nach Prüfung durch die Revisionskommission.", "Rapporto annuale dopo la verifica della Commissione di revisione."],
    "Например: Olena Ivanenko": ["Наприклад: Olena Ivanenko", "Par exemple : Olena Ivanenko", "Zum Beispiel: Olena Ivanenko", "Ad esempio: Olena Ivanenko"],
    "Работа, обучение, производство, сбыт, запуск проекта": ["Робота, навчання, виробництво, збут, запуск проєкту", "Emploi, formation, production, vente, lancement de projet", "Arbeit, Bildung, Produktion, Vertrieb, Projektstart", "Lavoro, formazione, produzione, vendita, avvio di progetto"],
    "Что вы производите, умеете или готовы развивать вместе": ["Що ви виробляєте, вмієте або готові розвивати разом", "Ce que vous produisez, savez faire ou souhaitez développer ensemble", "Was Sie produzieren, können oder gemeinsam entwickeln möchten", "Cosa producete, sapete fare o desiderate sviluppare insieme"],
    "Коротко опишите вопрос или предложение": ["Коротко опишіть питання або пропозицію", "Décrivez brièvement la question ou la proposition", "Beschreiben Sie kurz die Frage oder den Vorschlag", "Descrivete brevemente la domanda o la proposta"]
    ,"Статус: авторизован как": ["Статус: авторизовано як", "Statut : connecté en tant que", "Status: angemeldet als", "Stato: accesso effettuato come"]
    ,"Совместная ярмарка в Zurich": ["Спільний ярмарок у Zurich", "Foire commune à Zurich", "Gemeinsame Messe in Zürich", "Fiera comune a Zurigo"]
    ,"Собираем производителей, ремесленников и координаторов для общей торговой площадки.": ["Об'єднуємо виробників, ремісників і координаторів для спільного торгового майданчика.", "Nous réunissons producteurs, artisans et coordinateurs pour une plateforme commerciale commune.", "Wir bringen Produzenten, Handwerker und Koordinatoren für eine gemeinsame Handelsplattform zusammen.", "Riuniamo produttori, artigiani e coordinatori per una piattaforma commerciale comune."]
    ,"Конкурс Фонда поддержки талантов": ["Конкурс Фонду підтримки талантів", "Concours du Fonds de soutien aux talents", "Wettbewerb des Talentförderfonds", "Concorso del Fondo di sostegno ai talenti"]
    ,"Готовим проекты на конкурс микрогрантов для членов кооператива.": ["Готуємо проєкти на конкурс мікрогрантів для членів кооперативу.", "Nous préparons des projets pour le concours de micro-subventions destiné aux membres.", "Wir bereiten Projekte für den Mikrozuschuss-Wettbewerb für Mitglieder vor.", "Prepariamo progetti per il concorso di micro-sovvenzioni destinato ai soci."]
  });

  const english = {
    "Язык": "Language",
    "Язык сайта": "Website language",
    "Основная навигация": "Main navigation",
    "О кооперативе": "About the cooperative",
    "Членство": "Membership",
    "Управление": "Governance",
    "Голосование": "Voting",
    "Общение": "Community",
    "Новости": "News",
    "Кооператив «Коло» | Возможности через сотрудничество": "Kolo Cooperative | Opportunity through cooperation",
    "Торгово-промышленный и социальный кооператив": "Commercial, industrial and social cooperative",
    "Торгово-промышленный и социальный кооператив «Коло»": "Kolo Commercial, Industrial and Social Cooperative",
    "«Коло» объединяет таланты в Швейцарии": "Kolo brings talents together in Switzerland",
    "Совместное производство, честная торговля, обучение и социальные проекты для профессиональной интеграции переселенцев. Каждый член участвует в управлении по принципу «один член — один голос».": "Shared production, fair trade, education and social projects for professional integration. Every member participates under the principle “one member, one vote”.",
    "зарегистрированных участников кооператива": "registered cooperative members",
    "Стать членом": "Become a member",
    "Как работает «Коло»": "How Kolo works",
    "членские и партнерские взносы": "member and partner contributions",
    "профилей участников": "member profiles",
    "активных участников проектов": "active project members",
    "возвращено при прекращении участия": "refunded upon withdrawal",
    "реализованных проектов": "completed projects",
    "Социальная экономика": "Social economy",
    "Создаем работу и возможности вместе": "Creating jobs and opportunities together",
    "Кооператив помогает участникам раскрывать профессиональные и творческие способности, находить партнеров, производить и продавать товары и услуги.": "The cooperative helps members develop professional and creative skills, find partners, and produce and sell goods and services.",
    "Интеграция и работа": "Integration and employment",
    "Рабочие места, языковая поддержка, обучение и профессиональные связи в Швейцарии.": "Jobs, language support, education and professional networks in Switzerland.",
    "Производство и торговля": "Production and trade",
    "Совместный бренд, ярмарки, маркетинг и каналы сбыта продукции членов кооператива.": "A shared brand, fairs, marketing and sales channels for members' products.",
    "Фонд талантов": "Talent Fund",
    "Микрогранты до 3 000 CHF, беспроцентные займы и консультации для новых проектов.": "Microgrants up to CHF 3,000, interest-free loans and advice for new projects.",
    "Демократическое управление": "Democratic governance",
    "Общее собрание, представители секторов, открытые решения и финансовый контроль.": "General assembly, sector representatives, transparent decisions and financial oversight.",
    "Торговля": "Trade",
    "Ремесла": "Crafts",
    "Фермерство": "Farming",
    "Культура": "Culture",
    "Образование": "Education",
    "Технологии": "Technology",
    "Вступление и поддержка": "Membership and support",
    "Выберите формат участия": "Choose how to participate",
    "Поддержать кооператив": "Support the cooperative",
    "от 100 CHF": "from CHF 100",
    "Взнос сторонника без оформления членства и права голоса.": "A supporter contribution without membership or voting rights.",
    "Заявление, профиль участника, доступ к программам и один голос.": "Application, member profile, program access and one vote.",
    "Активный участник": "Active member",
    "Членство, видео-визитка и участие в проектах или выборах сектора.": "Membership, introduction video and participation in projects or sector elections.",
    "Заявление на участие": "Participation application",
    "Зарегистрироваться через Google": "Register with Google",
    "или заполните форму": "or complete the form",
    "Имя и фамилия": "Full name",
    "Например: Olena Ivanenko": "For example: Olena Ivanenko",
    "Кантон": "Canton",
    "Направление кооператива": "Cooperative sector",
    "Сумма, CHF": "Amount, CHF",
    "Цели и необходимая поддержка": "Goals and support needed",
    "Работа, обучение, производство, сбыт, запуск проекта": "Employment, education, production, sales, project launch",
    "Компетенции и предложение": "Skills and proposal",
    "Что вы производите, умеете или готовы развивать вместе": "What you produce, can do or want to develop together",
    "Ссылка на видео-визитку": "Introduction video link",
    "Принимаю Статут, кооперативные принципы и условия прекращения участия.": "I accept the Statutes, cooperative principles and withdrawal terms.",
    "Подать заявление и внести взнос": "Submit application and contribution",
    "Последний ID участника": "Latest member ID",
    "Члены кооператива получают уникальный ID для доступа к голосованиям, отчетам и программам поддержки.": "Members receive a unique ID for voting, reports and support programs.",
    "Прекращение участия": "End participation",
    "ID участника": "Member ID",
    "Причина": "Reason",
    "Не соблюдены условия сотрудничества": "Cooperation terms were not met",
    "Запрос участника": "Member request",
    "Ошибка платежа": "Payment error",
    "Прекратить участие и оформить возврат": "End participation and request refund",
    "Прозрачное управление": "Transparent governance",
    "Члены определяют развитие кооператива": "Members shape the cooperative's future",
    "Общее собрание": "General assembly",
    "Совет представителей": "Council of representatives",
    "Правление": "Board",
    "Ревизионная комиссия": "Audit committee",
    "Утверждает стратегию, бюджет, распределение прибыли и изменения Статута.": "Approves strategy, budget, profit distribution and changes to the Statutes.",
    "Делегаты от направлений определяют приоритеты и контролируют Правление.": "Sector delegates set priorities and oversee the Board.",
    "Организует текущую деятельность, проекты, сделки и партнерства.": "Manages daily activities, projects, transactions and partnerships.",
    "Проверяет финансовую отчетность и целевое использование средств.": "Reviews financial reports and the designated use of funds.",
    "развитие кооператива": "cooperative development",
    "Фонд поддержки талантов": "Talent Support Fund",
    "резервный фонд": "reserve fund",
    "распределение членам по решению собрания": "distribution to members by assembly decision",
    "Пример распределения прибыли. Процентные доли ежегодно утверждаются органами управления кооператива.": "Example profit distribution. Percentages are approved annually by the cooperative's governing bodies.",
    "Один член — один голос": "One member — one vote",
    "Участвуйте в решениях кооператива": "Take part in cooperative decisions",
    "Вход участника": "Member login",
    "Ваш ID": "Your ID",
    "Авторизоваться": "Sign in",
    "Статус: не авторизован.": "Status: not signed in.",
    "Статус: авторизован как": "Status: signed in as",
    "Текущее голосование": "Current vote",
    "Направить 20% годовой прибыли в Фонд поддержки талантов?": "Allocate 20% of annual profit to the Talent Support Fund?",
    "Да": "Yes",
    "Нет": "No",
    "Не компетентен": "No opinion",
    "Коммуникация": "Communication",
    "Площадка для общения и новых тем": "A space for discussion and new topics",
    "Предложить тему или проект": "Propose a topic or project",
    "Название": "Title",
    "Категория": "Category",
    "Совместный проект": "Joint project",
    "Производство": "Production",
    "Социальная программа": "Social program",
    "Сообщение": "Message",
    "Коротко опишите вопрос или предложение": "Briefly describe the question or proposal",
    "Опубликовать тему": "Publish topic",
    "Темы сообщества": "Community topics",
    "Бот-конструктор": "Poll assistant",
    "Опросы на разные темы": "Polls on various topics",
    "Создать опрос": "Create a poll",
    "Вопрос": "Question",
    "Режим ответов": "Answer mode",
    "Ответы по контексту вопроса": "Context-based answers",
    "Собрать варианты": "Generate options",
    "Черновик опроса": "Poll draft",
    "Введите вопрос, чтобы бот предложил варианты ответов.": "Enter a question to generate answer options.",
    "Медиа-мониторинг": "Media monitoring",
    "Новости, общественный эффект и открытость": "News, social impact and transparency",
    "Социальный эффект в Швейцарии": "Social impact in Switzerland",
    "Тон: осторожно-позитивный": "Tone: cautiously positive",
    "Открытая отчетность": "Transparent reporting",
    "Тон: смешанный": "Tone: mixed",
    "Социальные сети и автопостинг": "Social media and automated posting",
    "Сформировать автопост": "Generate a post",
    "Прототип цифровой платформы кооператива · юридические документы и платежи требуют проверки в Швейцарии": "Digital cooperative platform prototype · legal documents and payments require verification in Switzerland"
  };

  const languages = ["uk", "fr", "de", "it"];
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();

  function translate(source, language) {
    if (language === "ru") return source;
    if (language === "en") return english[source] ?? source;
    const row = translations[source];
    return row ? row[languages.indexOf(language)] : source;
  }

  function applyLanguage(language) {
    document.documentElement.lang = language;
    document.title = translate("Кооператив «Коло» | Возможности через сотрудничество", language);

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const source = originalText.get(node);
      const trimmed = source.trim();
      if (!trimmed) continue;
      node.nodeValue = source.replace(trimmed, translate(trimmed, language));
    }

    document.querySelectorAll("[placeholder], [aria-label], [alt]").forEach((element) => {
      if (!originalAttributes.has(element)) {
        originalAttributes.set(element, {
          placeholder: element.getAttribute("placeholder"),
          ariaLabel: element.getAttribute("aria-label"),
          alt: element.getAttribute("alt")
        });
      }
      const source = originalAttributes.get(element);
      ["placeholder", "aria-label", "alt"].forEach((attribute) => {
        const key = attribute === "aria-label" ? "ariaLabel" : attribute;
        if (source[key]) element.setAttribute(attribute, translate(source[key], language));
      });
    });

    localStorage.setItem("kolo-language", language);
    window.koloLanguage = language;
    const activeFlag = document.querySelector("#activeLanguageFlag");
    if (activeFlag) activeFlag.className = `active-language-flag flag-${language}`;
    window.dispatchEvent(new CustomEvent("kolo-language-change", { detail: language }));
  }

  window.koloT = (source) => translate(source, window.koloLanguage || "ru");
  window.koloLocale = () => localeMap[window.koloLanguage || "ru"];

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.querySelector("#languageSelect");
    const language = localStorage.getItem("kolo-language") || "ru";
    select.value = language;
    select.addEventListener("change", () => applyLanguage(select.value));
    applyLanguage(language);
  });
})();
