// ===== Configuration des news =====
// Ajoute tes news ici. Les plus récentes en premier.
//
// Chaque news a :
//   - id        : identifiant unique
//   - date      : date de publication (YYYY-MM-DD)
//   - showUntil : date jusqu'à laquelle la news apparaît en accueil (YYYY-MM-DD)
//                 Après cette date, elle reste visible uniquement sur la page News.
//   - icon      : emoji affiché à côté
//   - mod       : (optionnel) identifiant du mod associé; utilise son image par défaut
//   - badge     : type de badge (announcement, maintenance, urgent, update, event, info)
//   - image     : (optionnel) chemin vers une image affichée dans le slider
//                 Prioritaire sur mod et peut être { fr: "...", en: "..." }.
//   - title     : { fr: "...", en: "..." }
//   - content   : { fr: "...", en: "..." }  (HTML autorisé)
//   - remainingTime: (optionnel) { target: "date ISO avec décalage horaire" }
//
// Exemple : mod: 'acatar' utilise l'image par défaut d'Acatar;
//           ajouter image: '...' permet de la remplacer pour cette news.

const newsConfig = [
  {
    id: 'site-1-4-0-and-acatar-1-1-2-release',
    date: '2026-12-18',
    showUntil: '2026-12-25',
    icon: '🎉',
    badge: 'announcement',
    remainingTime: {
      target: '2026-12-19T17:00:00+01:00'
    },
    title: {
      fr: 'Le site passe en version 1.4.0 — Acatar 1.1.2 arrive demain !',
      en: 'The site is now on version 1.4.0 — Acatar 1.1.2 arrives tomorrow!'
    },
    content: {
      fr: `<p>La version <strong>1.4.0 du site</strong> est disponible ! Voici les principales nouveautés :</p>
           <ul>
             <li>Les filtres des patchnotes et des actualités permettent plusieurs sélections.</li>
             <li>Un panneau de paramètres permet de régler le carrousel et les effets du mode hiver, avec des options pour réduire les animations et choisir la densité des flocons.</li>
             <li>La navigation et les pages ont été améliorées, notamment sur mobile, et le thème Ice Spikes a été retravaillé.</li>
           </ul>
           <p>Pour consulter le patch complet du site, rendez-vous sur <a href="https://github.com/Phax709/Phax-mods-wiki" target="_blank" rel="noopener">GitHub</a>.</p>
           <p><strong>Acatar 1.1.2 pour Minecraft 26.1.2</strong> sera disponible demain, le 19 décembre, à <strong>17 h (heure de Paris)</strong>.</p>
           <p>Le patch est déjà consultable avant la sortie du mod : <a href="https://phax709.github.io/Phax-mods-wiki/pages/patchnotes.html">voir les notes de mise à jour</a>.</p>`,
      en: `<p><strong>Website version 1.4.0</strong> is now available! Here are the main highlights:</p>
           <ul>
             <li>Patch note and news filters now support multiple selections.</li>
             <li>A settings panel lets you adjust the carousel and winter effects, including reduced motion and snowflake density options.</li>
             <li>Navigation and pages have been improved, especially on mobile, and the Ice Spikes theme has been refined.</li>
           </ul>
           <p>To view the complete website patch, visit <a href="https://github.com/Phax709/Phax-mods-wiki" target="_blank" rel="noopener">GitHub</a>.</p>
           <p><strong>Acatar 1.1.2 for Minecraft 26.1.2</strong> will be available tomorrow, December 19, at <strong>5 PM Paris time</strong>.</p>
           <p>The patch notes are already available to read before the mod release: <a href="https://phax709.github.io/Phax-mods-wiki/pages/patchnotes.html">view the patch notes</a>.</p>`
    }
  },
    {
    id: 'acatar-1-1-1-release',
    date: '2026-12-06',
    showUntil: '2026-12-13',
    icon: '🎉',
    badge: 'update',
    mod: 'acatar',
    title: {
      fr: 'Acatar 1.1.1 est disponible pour Minecraft 26.1.2 !',
      en: 'Acatar 1.1.1 is now available for Minecraft 26.1.2!'
    },
    content: {
      fr: `<p>La mise à jour <strong>1.1.1 d'Acatar</strong> est maintenant disponible pour Minecraft <strong>26.1.2</strong>.</p>
           <p>Je n'ai pas pu publier cette mise à jour plus tôt, car j'étais malade et je n'ai donc pas pu travailler dessus.</p>
           <p>Cette mise à jour apporte plusieurs ajustements, ajoute du contenu qui avait été oublié lors de la mise à jour précédente et corrige un problème concernant l'<strong>Ondegel</strong>.</p>
           <p>Sauf si un autre problème majeur est découvert, ce sera la dernière mise à jour pour Minecraft 26.1.2, afin de laisser la place à la version <strong>26.3</strong>.</p>
           <p>Merci pour votre patience et votre soutien !</p>`,
      en: `<p><strong>Acatar 1.1.1</strong> is now available for Minecraft <strong>26.1.2</strong>.</p>
           <p>I couldn't release this update sooner because I was ill and therefore couldn't work on it.</p>
           <p>This update includes several adjustments, adds content that was missed in the previous update, and fixes an issue with the <strong>Wavegel</strong>.</p>
           <p>Unless another major issue is discovered, this will be the final update for Minecraft 26.1.2, making way for version <strong>26.3</strong>.</p>
           <p>Thank you for your patience and support!</p>`
    }
  },
  {
    id: 'acatar-wilds-of-the-midler-released',
    date: '2026-11-27',
    showUntil: '2026-12-04',
    icon: '🎉',
    badge: 'update',
    mod: 'acatar',
    title: {
      fr: 'Acatar 1.1.0 est disponible !',
      en: 'Acatar 1.1.0 is now available!'
    },
    content: {
      fr: `<p>La mise à jour <strong>Terres Sauvages du Midler</strong> est maintenant disponible pour Minecraft <strong>26.1.2</strong>.</p>
           <p>C'est la plus grosse mise à jour que j'aie jamais réalisée, et son développement m'a pris plus de <strong>deux mois</strong>.</p>
           <p>Un patch correctif suivra après la sortie, dès que j'aurai trouvé une solution aux derniers bugs connus.</p>
           <p>Malheureusement, d'importants problèmes techniques sont survenus lors de la migration du contenu et de la compilation (build) du mod pour Minecraft 1.21.1. Le maintien de cette version n'étant plus viable techniquement, j'ai pris la décision d'arrêter définitivement son support.
            Par conséquent, la version 1.4.3 restera la dernière version disponible pour la 1.21.1, et la mise à jour Terres Sauvages ne pourra malheureusement pas voir le jour sur cette version du jeu.
            Désolé pour ce désagrément, et merci pour votre compréhension et votre soutien !</p>
           <p>Merci pour votre patience et votre soutien !</p>`,
      en: `<p>The <strong>Wilds of the Midler</strong> update is now available for Minecraft <strong>26.1.2</strong>.</p>
           <p>This is the biggest update I have ever made, and it took me over <strong>two months</strong> to complete.</p>
           <p>A post-release patch will follow once I have found solutions for the remaining known bugs.</p>
           <p>Unfortunately, significant technical issues occurred while migrating the content and building the mod for Minecraft 1.21.1. Since maintaining this version is no longer technically viable, I have made the decision to permanently discontinue its support.
            Consequently, version 1.4.3 will remain the final release available for 1.21.1, and the Wildlands (ou Terres Sauvages) update will unfortunately not be released for this version of the game.
            Sorry for the inconvenience, and thank you for your understanding and support!</p>
           <p>Thank you for your patience and support!</p>`
    }
  },
  {
    id: 'acatar-wilds-of-the-midler-release',
    date: '2026-11-25',
    showUntil: '2026-11-26',
    icon: '🌿',
    badge: 'announcement',
    mod: 'acatar',
    remainingTime: {
      target: '2026-11-27T17:00:00+01:00'
    },
    title: {
      fr: 'Acatar : sortie des Terres Sauvages du Midler vendredi à 17 h !',
      en: 'Acatar: Wilds of the Midler releases Friday at 5 PM!'
    },
    content: {
      fr: `<p>J'annonce la sortie de la mise à jour <strong>Terres Sauvages du Midler</strong> pour ce vendredi 27 novembre à 17 h, heure de Paris. Le compte à rebours ci-dessus vous indique la date et l'heure correspondantes dans votre fuseau horaire.</p>
           <p>Le développement entre maintenant en <strong>phase de test</strong>. Les structures sont finalisées et la progression du développement de cette mise à jour est désormais à <strong>100 %</strong>. Je vais maintenant tester le contenu et effectuer les dernières vérifications avant la sortie.</p>
           <p>Merci pour votre patience et votre soutien !</p>`,
      en: `<p>The <strong>Wilds of the Midler</strong> update is scheduled to release this Friday, November 27 at 5 PM Paris time. The countdown above shows the corresponding date and time in your local time zone.</p>
           <p>Development is now entering the <strong>testing phase</strong>. The structures are finalized, and development progress for this update has reached <strong>100%</strong>. I will now test the content and carry out the final checks before release.</p>
           <p>Thank you for your patience and support!</p>`
    }
  },
  {
    id: 'acatar-wilds-of-the-midler-next-week',
    date: '2026-11-18',
    showUntil: '2026-12-01',
    icon: '🌿',
    badge: 'announcement',
    title: {
      fr: 'Point développement : Avancement du Midler et objectifs du site',
      en: 'Development update: Midler progress and website goals'
    },
    content: {
      fr: `<p>Bonne nouvelle concernant la prochaine mise à jour d'<strong>Acatar</strong> : le développement avance bien, et la mise à jour <strong>Terres Sauvages du Midler</strong> pourrait finalement arriver dès la semaine prochaine !</p>
           <p>La première refonte complète de la structure du boss <strong>Colossum</strong> est maintenant terminée et fonctionne parfaitement comme prévu.</p>
           <p>Je travaille actuellement à étendre le support multilingue aux actualités, afin qu'elles soient disponibles dans les <strong>9 langues</strong> prises en charge. Concernant les phrases déjà présentes dans les patchnotes ou celles à venir, si certaines tournures ou formulations ne semblent pas naturelles, je m'en excuse : je développe tout seul et je dois donc effectuer moi-même toutes les vérifications nécessaires.</p>
           <p>Concernant le wiki, une mise à jour est prévue <strong>au début de 2027</strong> afin d'ajouter plusieurs fiches encore manquantes. De nouvelles fiches feront notamment leur apparition pour accompagner les nouveautés de la mise à jour Terres Sauvages du Midler. Les fiches déjà existantes qui auront été modifiées par cette mise à jour seront également mises à jour afin de rester fidèles au contenu du mod.</p>
           <p>Pour 2027, plusieurs objectifs sont également envisagés. Toutes les fiches pourraient être réorganisées en interne afin d'y intégrer le support des langues, avec plusieurs points du site à vérifier ou à modifier si nécessaire. Une nouvelle présentation des fiches pourrait aussi être ajoutée à cette occasion, afin d'apporter davantage de détails qu'actuellement. Le site pourrait également recevoir quelques nouvelles fonctionnalités pratiques.</p>
           <p>Voici les premiers prototypes de présentation qui pourraient arriver sur le site par la suite :</p>
           <p><img src="pages/images/ui/phax709-studios_prototype_card_wiki1.png" alt="Prototype de fiche wiki — présentation principale" style="max-width: 100%; height: auto; margin: 10px 0; border-radius: 6px;" /></p>
           <p><img src="pages/images/ui/phax709-studios_prototype_card_wiki2.png" alt="Prototype de fiche wiki — présentation détaillée" style="max-width: 100%; height: auto; margin: 10px 0; border-radius: 6px;" /></p>
           <p>Ces annonces donnent simplement une idée des travaux prévus à venir : les échéances pourront naturellement évoluer selon l'avancement du développement. Merci pour votre soutien et à très bientôt pour la suite !</p>`,
      en: `<p>Good news regarding <strong>Acatar</strong>'s next update: development is progressing well, and the <strong>Wilds of the Midler</strong> update could finally arrive as soon as next week!</p>
           <p>The first complete overhaul of the <strong>Colossum</strong> boss structure is now finished and works perfectly as intended.</p>
           <p>I am currently working to add multilingual support to the news, so that they will be available in all <strong>9 supported languages</strong>. For phrases already present in the patch notes or those that will be added in the future, I apologize if some wording or phrasing does not sound natural: I am developing everything on my own and have to carry out all these checks myself.</p>
           <p>Regarding the wiki, an update is planned for <strong>early 2027</strong> to add several missing cards. New cards will also appear, especially for the new content from the Wilds of the Midler update. Existing cards affected by the update will be revised as well so they remain accurate.</p>
           <p>Several goals are also being considered for 2027. All cards could be reorganized internally to support languages, with several areas of the site needing to be checked or changed when necessary. A redesigned card presentation could also be added to provide more details than are currently available. The site could also receive several useful new features.</p>
           <p>Here are the first presentation prototypes that could be added to the site later:</p>
           <p><img src="pages/images/ui/phax709-studios_prototype_card_wiki1.png" alt="Wiki card prototype — main presentation" style="max-width: 100%; height: auto; margin: 10px 0; border-radius: 6px;" /></p>
           <p><img src="pages/images/ui/phax709-studios_prototype_card_wiki2.png" alt="Wiki card prototype — detailed presentation" style="max-width: 100%; height: auto; margin: 10px 0; border-radius: 6px;" /></p>
           <p>This announcement only outlines the work currently planned for the future: deadlines may naturally change depending on development progress. Thank you for your support, and stay tuned for more!</p>`
    }
  },
  {
    id: 'acatar-structure-overhaul-delay',
    date: '2026-11-05',
    showUntil: '2026-11-15',
    icon: '🏗️',
    badge: 'announcement',
    title: {
      fr: 'Acatar : la refonte des structures prend plus de temps que prévu',
      en: 'Acatar: the structure overhaul is taking longer than expected'
    },
    content: {
      fr: `<p>Je voulais vous tenir au courant : la refonte des structures prend plus de temps que prévu. Petit teaser : elles seront construites à l'aide de <strong>blocs de puzzle</strong>. Cela m'oblige à revoir entièrement leur génération afin qu'elles apparaissent correctement dans le monde, sans décalages ni désalignements.</p>
           <p>Mon objectif est de finaliser <strong>trois structures d'ici au 15 novembre</strong> : les deux arènes de combat des boss déjà présents, ainsi qu'une troisième structure dédiée à la créature <span class="news-secret">secret</span>.</p>
           <p>La mise à jour sortira lorsqu'elle sera prête, avec le moins de bugs possible. Si je n'arrive pas à la terminer d'ici au 15 novembre, je la reporterai au plus tard au <strong>5 décembre</strong>.</p>
           <p>Comme <strong>GTA VI</strong> doit sortir le 19 novembre, je prendrai probablement une petite pause pour en profiter. J'ai aussi besoin de souffler après tout le travail fourni sur cette mise à jour : je développe et teste tout seul, en interne.</p>
           <p>J'espère ne pas trop vous décevoir, mais il me semblait important de vous tenir au courant de l'avancée du projet. Merci pour votre patience et votre soutien !</p>`,
      en: `<p>I wanted to keep you updated: the structure overhaul is taking longer than expected. Here's a little teaser: the structures will be built using <strong>jigsaw blocks</strong>. This means I have to rework their generation so they spawn properly in the world, without offsets or misalignment.</p>
           <p>My goal is to finish <strong>three structures by November 15</strong>: the two combat arenas for the existing bosses, plus a third structure dedicated to the creature <span class="news-secret">secret</span>.</p>
           <p>The update will be released when it's ready, with as few bugs as possible. If I can't finish it by November 15, I'll postpone it to no later than <strong>December 5</strong>.</p>
           <p>Since <strong>Grand Theft Auto VI</strong> is set to release on November 19, I'll probably take a short break to play it. I also need some time to recharge after all the work I've put into this update: I'm developing and testing everything on my own.</p>
           <p>I hope I won't disappoint too many of you, but I felt it was important to keep you informed about the project's progress. Thank you for your patience and support!</p>`
    }
  },
  {
    id: 'acatar-ashlands-final-development-phase',
    date: '2026-10-25',
    showUntil: '2026-11-15',
    icon: '🌋',
    badge: 'announcement',
    image: {
      fr: 'pages/images/ui/ashlands_teaser_fr.png',
      en: 'pages/images/ui/ashlands_teaser_en.png'
    },
    title: {
      fr: 'Acatar : le développement entre dans sa dernière phase !',
      en: 'Acatar: development enters its final phase!'
    },
    content: {
      fr: `<p>Le développement de la prochaine mise à jour d'<strong>Acatar</strong> entre dans sa dernière phase : les derniers ajouts et les finitions sont en cours !</p>
           <p>Il s'agit de la plus grosse mise à jour que le mod aura reçue depuis <strong>The Sakura Spirit Update</strong>. Les notes de mise à jour comptent déjà plus de <strong>25 lignes consacrées aux ajouts</strong>, ainsi qu'un nombre comparable de lignes de correctifs et de changements.</p>
           <p>Le <strong>31 octobre 2026</strong> est la date que je vise pour la sortie, mais elle n'est pas encore certaine. Si la mise à jour n'est pas prête à temps, sa sortie sera décalée à la semaine du <strong>2 novembre</strong>.</p>
           <p>Cette capture a été prise pendant le développement. Elle se rapproche de la version finale du biome, mais ne la représente pas exactement : le biome a depuis reçu davantage de contenu et a continué d'évoluer.</p>`,
      en: `<p>Development on the next <strong>Acatar</strong> update is entering its final phase: the last additions and finishing touches are underway!</p>
           <p>This will be the biggest update the mod has received since <strong>The Sakura Spirit Update</strong>. The patch notes already contain over <strong>25 lines of additions</strong>, plus a comparable number of fixes and changes.</p>
           <p><strong>October 31, 2026</strong> is my target release date, but it is not confirmed yet. If the update is not ready in time, its release will be pushed to the week of <strong>November 2</strong>.</p>
           <p>This screenshot was taken during development. It is close to the biome's final version, but does not show it exactly: the biome has since received more content and continued to evolve.</p>`
    }
  },
  {
    id: 'acatar-wilds-of-the-midler-teaser',
    date: '2026-10-20',
    showUntil: '2026-11-15',
    icon: '🌿',
    badge: 'announcement',
    title: {
      fr: 'Acatar dévoile le titre de sa prochaine mise à jour !',
      en: 'Acatar reveals the title of its next update!'
    },
    content: {
      fr: `<p>La prochaine mise à jour d'<strong>Acatar</strong> a désormais un titre : <strong>Terres sauvages du Midler</strong> !</p>
           <p>Le développement avance très bien, malgré quelques surprises de la part de <strong>MCreator</strong>. Je m'efforce de les contourner ou de trouver des solutions pour rendre possibles toutes les nouveautés prévues. Si tout continue ainsi, la mise à jour pourrait arriver prochainement.</p>
           <p>Le patch présenté précédemment s'est d'ailleurs bien étoffé depuis !</p>
           <p><img src="pages/images/ui/acatar_wild_of_the_midler_update_fr.png" alt="Teaser de la mise à jour Terres sauvages du Midler" style="max-width: 100%; height: auto; margin: 10px 0; border-radius: 6px;" /></p>
           <p>Certaines créatures, autrefois ordinaires à la Surface, deviennent différentes dans cette dimension…</p>
           <p>J'ai d'ailleurs un message de Steve pour vous : « Cette dimension, autrefois pauvre et décevante, n'est plus… Le renouveau est… est… »</p>`,
      en: `<p>Acatar's next update now has a title: <strong>Wilds of the Midler</strong>!</p>
           <p>Development is progressing very well, despite a few surprises from <strong>MCreator</strong>. I'm working to find workarounds and make all the planned features possible. If things continue this way, the update could be released soon.</p>
           <p>The patch previewed earlier has grown considerably since then!</p>
           <p><img src="pages/images/ui/acatar_wild_of_the_midler_update.png" alt="Teaser for the Wilds of the Midler update" style="max-width: 100%; height: auto; margin: 10px 0; border-radius: 6px;" /></p>
           <p>Some creatures that once seemed ordinary on the Surface become different in this dimension…</p>
           <p>Steve also has a message for you: “This once poor and disappointing dimension is no more… The renewal is… is…”</p>`
    }
  },
  {
    id: 'phax-sirens-chaosium-wiki-overhaul',
    date: '2026-10-12',
    showUntil: '2027-02-28',
    icon: '🛠️',
    badge: 'announcement',
    title: {
      fr: 'Phax Sirens et Chaosium : refonte en préparation',
      en: 'Phax Sirens and Chaosium: an overhaul is in preparation'
    },
    content: {
      fr: `<p>Les mods <strong>Phax Sirens</strong> et <strong>Chaosium</strong> pourraient faire l'objet d'une refonte interne de leurs fichiers et de leur développement. En conséquence, leurs mods comme leurs wikis ne seront pas mis à jour tout de suite.</p>
           <p><strong>Phax Sirens</strong>, plus petit, mais qui nécessite des précisions techniques, pourrait être le premier à recevoir une mise à jour. Dans son état actuel, il ne répond pas à toutes les exigences que je me fixe pour le laisser tel quel : une refonte est donc nécessaire.</p>
           <p>Le développement de <strong>Chaosium</strong> ne dépendant pas entièrement de moi, le mod et son wiki seront mis à jour lorsque le mod sera prêt à être déployé sur les nouvelles versions de Minecraft.</p>
           <p>En attendant, les deux mods sont indiqués comme <strong>« En développement »</strong>. Vous pouvez consulter leur statut dans la section <strong>Statut</strong> de la page d'accueil, ou sur la page wiki de chaque mod, à la dernière ligne du tableau d'informations (« Statut »).</p>
           <p>Merci pour votre patience !</p>`,
      en: `<p><strong>Phax Sirens</strong> and <strong>Chaosium</strong> may undergo an internal overhaul of both their files and their development. As a result, neither the mods nor their wikis will be updated just yet.</p>
           <p><strong>Phax Sirens</strong> is the smaller mod, but its update requires some technical work, so it may be the first to receive one. In its current state, it does not meet all the requirements I set for leaving it as it is, so an overhaul is needed.</p>
           <p>Since <strong>Chaosium</strong>'s development does not depend entirely on me, the mod and its wiki will be updated when the mod is ready to be released for newer Minecraft versions.</p>
           <p>In the meantime, both mods are marked as <strong>“In development”</strong>. You can check their status in the <strong>Status</strong> section on the homepage, or on each mod's wiki page, in the last row of its information table (“Status”).</p>
           <p>Thank you for your patience!</p>`
    }
  },
  {
    id: 'secret-project-teaser',
    date: '2026-10-02',
    showUntil : '2027-02-01',
    icon: '❓',
    badge: 'announcement',
    image: 'pages/images/ui/mysterious.png',
    title: {
      fr: '??? : Un projet de longue date en réalisation...',
      en: '??? : A long-standing project in development...'
    },
    content: {
      fr: `<p>Un signal inconnu vient d'être détecté...</p>
           <p style="font-family: monospace; word-break: break-all; background: #1e1e1e; padding: 10px; border-radius: 6px; color: #00ffcc;">
             ..- -. / .--. .-. --- .--- . - / -.. .- -. ... / .-.. . ... / -- .. .-.. .. . ..- -..- / .--. .-. --- ..-. --- -. -.. ... / --- ..- / .--. .-.. ..- ... / .--. .-. --- -.-. .... . / .. -. - .-. .. --. ..- .
           </p>
           <p><em>Saurez-vous décoder ce message ?</em></p>`,
      en: `<p>An unknown signal has just been detected...</p>
           <p style="font-family: monospace; word-break: break-all; background: #1e1e1e; padding: 10px; border-radius: 6px; color: #00ffcc;">
             ..- -. / .--. .-. --- .--- . - / -.. .- -. ... / .-.. . ... / -- .. .-.. .. . ..- -..- / .--. .-. --- ..-. --- -. -.. ... / --- ..- / .--. .-.. ..- ... / .--. .-. --- -.-. .... . / .. -. - .-. .. --. ..- .
           </p>
           <p><em>Can you decode this message?</em></p>`
    }
  },
  {
    id: 'acatar-next-update-teaser-2',
    date: '2026-10-02',
    showUntil: '2026-11-15',
    icon: '🗝️',
    badge: 'announcement',
    image: 'pages/images/ui/teaser_acatar_nextupdate 2.png',
    title: {
      fr: 'Carnet de développement & Teasing : Que se prépare-t-il pour Acatar ?',
      en: 'Dev Log & Teaser: What\'s in Store for Acatar?'
    },
    content: {
      fr: `<p>Le développement avance très bien ! Pour vous faire patienter, voici un petit aperçu confidentiel des notes de mise à jour en cours de rédaction. Comme vous pouvez le constater, la liste des changements est déjà bien fournie, et elle est encore susceptible d'évoluer dans un futur proche !</p>
           <p><img src="pages/images/ui/teaser_acatar_nextupdate 2.1.png" alt="Teaser des fichiers de développement" style="max-width: 100%; height: auto; margin: 10px 0; border-radius: 6px;" /></p>
           <p>Notez qu'avec la sortie récente de <strong>Minecraft Dungeons II</strong>, certaines fonctionnalités seront reprises ou serviront d'inspiration pour enrichir le contenu lors de la refonte de la dimension du <strong>Midler</strong> !</p>
           <p>Le développement prend du temps car chaque nouveauté est testée pour garantir qu'elle soit fluide, opérationnelle et sans bug. D'ailleurs, de nombreux soucis identifiés lors des récentes phases de vérification ont déjà été résolus.</p>
           <p><em>Petite précision concernant le pourcentage de progression affiché sur le statut du mod :</em> celui-ci est donné <strong>à titre indicatif</strong>. Il est basé sur mon ressenti global par rapport à ce que je souhaite intégrer dans cette mise à jour, en répartissant différemment les pourcentages selon l'importance de chaque objectif.</p>
           <p>Merci pour votre soutien et à très vite pour la suite !</p>`,
      en: `<p>Development is progressing smoothly! To give you a sneak peek, here is a confidential preview of the patch notes currently being written. As you can see, the list of changes is already quite extensive and may continue to grow in the near future!</p>
           <p><img src="pages/images/ui/teaser_acatar_nextupdate 2.1.png" alt="Development files teaser" style="max-width: 100%; height: auto; margin: 10px 0; border-radius: 6px;" /></p>
           <p>Please note that with the recent release of <strong>Minecraft Dungeons II</strong>, some of its features will be brought over or serve as inspiration to enrich the content for the upcoming <strong>Midler</strong> dimension overhaul!</p>
           <p>Development takes time because every feature is thoroughly tested to ensure smooth, bug-free, and operational gameplay. In fact, many issues found during recent testing phases have already been fixed.</p>
           <p><em>A quick note regarding the progress percentage shown in the mod's status:</em> it is <strong>for guidance only</strong>. It reflects my overall assessment of what I want to include in this update, with percentages assigned according to the relative importance of each goal.</p>
           <p>Thank you for your support and stay tuned for more!</p>`
    }
  },
  {
    id: 'acatar-next-update-teaser-1',
    date: '2026-09-23',
    showUntil: '2026-11-15',
    icon: '🌳',
    badge: 'announcement',
    image: 'pages/images/ui/first_teaser_acatar_nextupdate.png',
    title: {
      fr: 'Aperçu : Un nouveau biome se dévoile !',
      en: 'Teaser: A new biome revealed!'
    },
    content: {
      fr: `<p>Découvrez un premier aperçu de la prochaine mise à jour d'<strong>Acatar</strong> !</p>
           <p>Ce biome semble renfermer quelque chose... À suivre !</p>
           <p><em>Pré-rendu en jeu — travail en cours, sujet à modifications.</em></p>`,
      en: `<p>Take a first look at the upcoming <strong>Acatar</strong> update!</p>
           <p>This biome seems to hold something hidden... To be continued!</p>
           <p><em>In-game preview — work in progress, subject to change.</em></p>`
    }
  },
  {
    id: 'acatar-sakura-biome-fix-info',
    date: '2026-09-15',
    showUntil: '2026-11-15',
    icon: '🌸',
    badge: 'update',
    image: 'pages/images/ui/breaking_news.jpg',
    title: {
      fr: 'Génération de la Forêt de Sakura & Compatibilité des mods',
      en: 'Sakura Forest Generation & Mod Compatibility'
    },
    content: {
      fr: `<p>Depuis la publication du correctif d'<strong>Acatar 1.0.1</strong> pour Minecraft 26.1.2, j'ai tout mis en œuvre pour réactiver la génération du biome « Forêt de Sakura ».</p>
           <p>Aucune solution classique ne fonctionnant, j'ai analysé le problème plus en profondeur. L'impossibilité de créer un monde est potentiellement due à un conflit avec un autre mod. Vérifiez si l'un de vos mods installés provoque ce souci. Dans mes configurations de test post-export, le mod <strong>Jade</strong> en était la cause, mais d'autres mods peuvent présenter ce problème avec les récentes versions de Minecraft.</p>
           <p>Je vous conseille de tester vos mods un par un si le problème persiste afin de trouver le responsable et le signaler à son créateur. Désolé pour la gêne occasionnée, mais cette étape s'avère nécessaire !</p>`,
      en: `<p>Since the release of the <strong>Acatar 1.0.1</strong> patch for Minecraft 26.1.2, I have been doing everything possible to restore the generation of the "Sakura Forest" biome.</p>
           <p>Since standard methods failed, I looked deeper into the source of the issue. The inability to create a world is potentially caused by a conflict with another mod. Please check if any mod in your setup causes this issue. In my post-export test configurations, the <strong>Jade</strong> mod was causing it, but other mods might have similar issues with recent Minecraft versions.</p>
           <p>I recommend testing your mods one by one if the problem persists to identify the culprit and report the bug to its respective author. Sorry for the inconvenience, but this check is necessary!</p>`
    }
  },
  {
    id: 'acatar-version-change',
    date: '2026-09-14',
    showUntil: '2026-10-15',
    icon: '🚀',
    badge: 'announcement',
    title: {
      fr: 'Avenir d\'Acatar : évolution des versions Minecraft',
      en: 'The Future of Acatar: Minecraft Version Updates'
    },
    content: {
      fr: `<p>Après quelques dernières mises à jour, le mod <strong>Acatar</strong> arrêtera le support de Minecraft 1.21.1 pour se concentrer sur <strong>Minecraft 26.1.2</strong>.</p>
           <p>Suite au changement de rythme des mises à jour de Mojang, ce choix permet de suivre le mouvement tout en évitant les bugs sur les anciennes versions.</p>`,
      en: `<p>After a few final updates, the <strong>Acatar</strong> mod will end support for Minecraft 1.21.1 and focus on <strong>Minecraft 26.1.2</strong>.</p>
           <p>Following Mojang's change in update pacing, this choice allows us to keep up while avoiding bugs on older versions.</p>`
    }
  },
  {
    id: 'bug-resolved',
    date: '2026-09-14',
    showUntil: '2026-09-25',
    icon: '✅',
    badge: 'update',
    image: 'pages/images/ui/new_logo_acatar.png',
    title: {
      fr: 'Problèmes résolus et fichiers en ligne !',
      en: 'Issues resolved and files are online!'
    },
    content: {
      fr: `<p>Tous les bugs signalés ont été résolus et la vérification sur CurseForge est passée. Les fichiers mis à jour sont désormais disponibles en ligne !</p>`,
      en: `<p>All reported bugs have been resolved and the CurseForge verification is complete. The updated files are now available online!</p>`
    }
  },
  {
    id: 'welcome',
    date: '2026-09-12',
    showUntil: '2026-11-01',
    icon: '🎉',
    badge: 'announcement',
    title: {
      fr: 'Nouveautés, mise à jour des mods et lancement de Phax709 Studios !',
      en: 'Updates, mod releases, and the launch of Phax709 Studios!'
    },
    content: {
      fr: `<p>Je suis vraiment fier de vous annoncer le lancement de ce tout nouveau site ! Le site officiel <strong>Wiki des Mods de Phax709</strong> change officiellement de nom pour devenir <strong>Phax709 Studios</strong>.</p>
          <p>Cela fait plusieurs mois que j'y travaille très régulièrement. La majeure partie de mon temps a été consacrée à la réécriture complète du moteur du site, à la refonte graphique ainsi qu'à la réorganisation de la structure des fichiers.</p>
          <p>Ce nouveau site bénéficie de deux atouts majeurs par rapport à l'ancien :</p>
          <ul>
            <li>Je peux désormais le maintenir et le modifier beaucoup plus facilement.</li>
            <li>Il dispose enfin d'une documentation quasi complète pour <strong>Acatar</strong>.</li>
            </ul>
          <p>Concernant les autres contenus : vous pouvez déjà noter que les 3 autres mods arriveront dans quelques semaines, il faudra patienter encore un tout petit peu ! De nouvelles fonctionnalités débarqueront également dans la prochaine mise à jour.</p>
          <p>Certains aspects du site pourront encore être légèrement modifiés afin de mieux correspondre à mes attentes et de le rendre plus facile à comprendre. Par exemple, je souhaite préciser ce que signifie exactement le statut « En développement » pour un mod. Il reste aussi quelques détails graphiques que j'aimerais peaufiner, mais tout cela arrivera en temps voulu.</p>
        <p>J'espère sincèrement que vous apprécierez tout le travail apporté à cette nouvelle version !</p>`,

      en: `<p>I am really proud to announce the launch of this brand-new site! The official site <strong>Wiki des Mods de Phax709</strong> is officially changing its name to <strong>Phax709 Studios</strong>.</p>
          <p>I've been working on this regularly for months. Most of the time was spent rewriting the entire site engine from scratch, redesigning the graphics, and reorganizing all the files.</p>
          <p>This new site brings two major advantages over the old one:</p>
          <ul>
            <li>I can now maintain and update it much more easily.</li>
            <li>It finally features almost complete documentation for <strong>Acatar</strong>.</li>
          </ul>
          <p>As for the rest of the content: the 3 other mods will arrive in a few weeks, so please be patient just a little longer! New features will also land in the next update.</p>
          <p>Some aspects of the site may still be adjusted to better match my expectations and make the site easier to understand. For example, I would like to clarify exactly what the "In development" status means for a mod. There are also a few visual details I'd like to polish, but that will come in due time.</p>
          <p>I truly hope you enjoy all the hard work put into this new site!</p>`
    }
  }
];
