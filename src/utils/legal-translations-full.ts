import { privacyPolicies, privacyUpdated } from '../data/privacy';

function privacyTranslation(locale: keyof typeof privacyPolicies) {
  const policy = privacyPolicies[locale];
  return {
    title: policy.title,
    intro: policy.intro,
    sections: policy.sections,
    disclaimer: `${policy.updatedLabel}: ${privacyUpdated}`,
  };
}

export const legalTranslations = {
  en: {
    seo: {
      privacyTitle: "Privacy Policy — StoopidCartoons",
      privacyDescription: "Privacy information for the StoopidCartoons website, Android apps, games, and future iOS apps.",
      termsTitle: "Terms of Service — StoopidCartoons",
      termsDescription: "Terms that apply to the StoopidCartoons website, apps, games, digital content, and related services."
    },
    privacy: privacyTranslation("en"),
    terms: {
      title: "Terms of Service",
      intro: "These Terms of Service govern your access to and use of the StoopidCartoons website, apps, games, digital content, store listings, and related services.",
      sections: [
        {
          title: "Acceptance and scope",
          body: "By accessing or using our website, apps, games, or related services, you agree to be bound by these Terms and by any additional product-specific rules, store terms, community standards, or purchase terms that apply to a particular service. If you do not agree, do not use the service."
        },
        {
          title: "Eligibility, accounts, and user responsibilities",
          body: "You are responsible for using our services lawfully and for keeping any account credentials, devices, and payment methods secure. If a service requires an account, the information you provide must be accurate and you must not impersonate another person, access another user's account without permission, or attempt to bypass access restrictions. If you are using the service on behalf of an entity, you represent that you have authority to bind that entity."
        },
        {
          title: "Licenses, stores, subscriptions, and purchases",
          body: "Subject to these Terms, StoopidCartoons grants you a limited, non-exclusive, non-transferable, revocable license to use our apps, games, and website for personal or internal lawful use. Apps distributed through Google Play, Apple, or other stores may also be subject to the terms, policies, and technical requirements of those stores. Prices, subscriptions, auto-renewal terms, virtual items, refunds, billing disputes, and family sharing rules may vary by platform and product, and where store rules control the transaction, those rules also apply."
        },
        {
          title: "Acceptable use",
          body: "You must not copy, modify, resell, scrape, reverse engineer except where mandatory law permits, disrupt, overload, probe, exploit vulnerabilities in, cheat within, automate abusive access to, or otherwise misuse our services. You must not upload unlawful content, infringing material, malware, deceptive content, or anything that interferes with other users, platform integrity, or our operations."
        },
        {
          title: "Intellectual property and feedback",
          body: "All trademarks, logos, artwork, audio, video, text, code, designs, characters, gameplay elements, and other content made available by StoopidCartoons are owned by StoopidCartoons or its licensors and are protected by applicable intellectual property laws. Except for the limited license above, no rights are granted to you. If you send us feedback, ideas, or suggestions, you grant us a worldwide, royalty-free right to use them for any lawful product or business purpose without compensation to you."
        },
        {
          title: "Availability, updates, and third-party services",
          body: "We may modify, update, suspend, discontinue, or remove any service, feature, content, or compatibility support at any time. We are not obligated to maintain any particular feature, online mode, ranking, save data, or backward compatibility unless required by law or stated expressly in a product offering. Our services may link to or interoperate with third-party websites, stores, payment providers, analytics tools, or platform services, and we are not responsible for third-party services that we do not control."
        },
        {
          title: "Disclaimers and limitation of liability",
          body: "To the maximum extent permitted by law, our services are provided on an 'as is' and 'as available' basis without warranties of any kind, whether express, implied, or statutory. To the maximum extent permitted by law, StoopidCartoons and its affiliates, licensors, and service providers will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for loss of profits, revenue, data, goodwill, or business opportunities arising out of or related to the use of the services. Nothing in these Terms excludes or limits liability that cannot be excluded or limited under applicable law."
        },
        {
          title: "Termination, governing law, and contact",
          body: "We may suspend or terminate access to any service if we reasonably believe you violated these Terms, created risk for users or platforms, or where required for security, legal, or operational reasons. You may stop using our services at any time. These Terms are governed by the laws applicable to the operator of the service, without prejudice to any mandatory consumer protections that apply in your country of residence. For legal notices, rights-related requests, support issues, or business inquiries, use the contact details published on our website."
        }
      ],
      disclaimer: "Last updated: March 19, 2026."
    }
  },

  de: {
    seo: {
      privacyTitle: "Datenschutzerklärung — StoopidCartoons",
      privacyDescription: "Datenschutzinformationen für die StoopidCartoons-Website, Android-Apps, Spiele und zukünftige iOS-Apps.",
      termsTitle: "Nutzungsbedingungen — StoopidCartoons",
      termsDescription: "Bedingungen für die StoopidCartoons-Website, Apps, Spiele, digitale Inhalte und zugehörige Dienste."
    },
    privacy: privacyTranslation("de"),
    terms: {
      title: "Nutzungsbedingungen",
      intro: "Diese Nutzungsbedingungen regeln Ihren Zugriff auf und Ihre Nutzung der StoopidCartoons-Website, Apps, Spiele, digitalen Inhalte, Store-Einträge und zugehörigen Dienste.",
      sections: [
        {
          title: "Akzeptanz und Geltungsbereich",
          body: "Durch den Zugriff auf oder die Nutzung unserer Website, Apps, Spiele oder zugehörigen Dienste erklären Sie sich mit diesen Bedingungen sowie mit allen zusätzlichen produktspezifischen Regeln, Store-Bedingungen, Community-Standards oder Kaufbedingungen einverstanden, die für einen bestimmten Dienst gelten. Wenn Sie nicht einverstanden sind, dürfen Sie den Dienst nicht nutzen."
        },
        {
          title: "Berechtigung, Konten und Pflichten der Nutzer",
          body: "Sie sind dafür verantwortlich, unsere Dienste rechtmäßig zu nutzen und Zugangsdaten, Geräte und Zahlungsmethoden zu sichern. Wenn ein Dienst ein Konto erfordert, müssen die von Ihnen bereitgestellten Informationen zutreffend sein, und Sie dürfen sich nicht als eine andere Person ausgeben, ohne Erlaubnis auf das Konto eines anderen Nutzers zugreifen oder Zugangsbeschränkungen umgehen. Wenn Sie den Dienst im Namen einer Organisation nutzen, sichern Sie zu, dass Sie befugt sind, diese Organisation zu binden."
        },
        {
          title: "Lizenzen, Stores, Abonnements und Käufe",
          body: "Vorbehaltlich dieser Bedingungen gewährt StoopidCartoons Ihnen eine beschränkte, nicht ausschließliche, nicht übertragbare und widerrufliche Lizenz zur Nutzung unserer Apps, Spiele und Website für persönliche oder interne rechtmäßige Zwecke. Apps, die über Google Play, Apple oder andere Stores vertrieben werden, können zusätzlich den Bedingungen, Richtlinien und technischen Anforderungen dieser Stores unterliegen. Preise, Abonnements, automatische Verlängerung, virtuelle Gegenstände, Erstattungen, Abrechnungsstreitigkeiten und Family-Sharing-Regeln können je nach Plattform und Produkt variieren; soweit die Store-Regeln die Transaktion bestimmen, gelten auch diese."
        },
        {
          title: "Zulässige Nutzung",
          body: "Sie dürfen unsere Dienste nicht kopieren, ändern, weiterverkaufen, scrapen, zurückentwickeln, soweit zwingendes Recht dies nicht erlaubt, stören, überlasten, auf Schwachstellen prüfen, innerhalb der Dienste betrügen, missbräuchlichen automatisierten Zugriff ausüben oder sie anderweitig missbrauchen. Sie dürfen keine rechtswidrigen Inhalte, verletzende Materialien, Malware, irreführende Inhalte oder sonstige Inhalte hochladen, die andere Nutzer, die Integrität von Plattformen oder unseren Betrieb beeinträchtigen."
        },
        {
          title: "Geistiges Eigentum und Feedback",
          body: "Alle Marken, Logos, Grafiken, Audio-, Video- und Textinhalte, Codes, Designs, Figuren, Gameplay-Elemente und sonstigen Inhalte, die von StoopidCartoons bereitgestellt werden, gehören StoopidCartoons oder seinen Lizenzgebern und sind durch geltende Gesetze zum geistigen Eigentum geschützt. Außer der oben genannten beschränkten Lizenz werden Ihnen keine weiteren Rechte eingeräumt. Wenn Sie uns Feedback, Ideen oder Vorschläge senden, gewähren Sie uns ein weltweites, lizenzfreies Recht, diese für jeden rechtmäßigen Produkt- oder Geschäftszweck ohne Vergütung zu nutzen."
        },
        {
          title: "Verfügbarkeit, Updates und Dienste Dritter",
          body: "Wir können jeden Dienst, jede Funktion, jeden Inhalt oder jede Kompatibilitätsunterstützung jederzeit ändern, aktualisieren, aussetzen, einstellen oder entfernen. Wir sind nicht verpflichtet, eine bestimmte Funktion, einen Onlinemodus, ein Ranking, Speicherdaten oder eine Rückwärtskompatibilität aufrechtzuerhalten, sofern dies nicht gesetzlich vorgeschrieben ist oder ausdrücklich in einem Produktangebot zugesagt wird. Unsere Dienste können auf Websites, Stores, Zahlungsanbieter, Analysewerkzeuge oder Plattformdienste Dritter verlinken oder mit ihnen zusammenarbeiten; für solche von uns nicht kontrollierten Dienste Dritter sind wir nicht verantwortlich."
        },
        {
          title: "Gewährleistungsausschlüsse und Haftungsbegrenzung",
          body: "Soweit gesetzlich zulässig, werden unsere Dienste ohne jegliche Gewährleistung, ausdrücklich, stillschweigend oder gesetzlich, im Zustand 'wie besehen' und 'wie verfügbar' bereitgestellt. Soweit gesetzlich zulässig, haften StoopidCartoons sowie verbundene Unternehmen, Lizenzgeber und Dienstleister nicht für indirekte, zufällige, besondere, Folge-, exemplarische oder Strafschäden oder für entgangenen Gewinn, Umsatz, Daten, Goodwill oder Geschäftsmöglichkeiten, die sich aus der Nutzung der Dienste ergeben oder damit zusammenhängen. Nichts in diesen Bedingungen schließt eine Haftung aus oder beschränkt sie, soweit dies nach geltendem Recht nicht zulässig ist."
        },
        {
          title: "Beendigung, anwendbares Recht und Kontakt",
          body: "Wir können den Zugang zu einem Dienst aussetzen oder beenden, wenn wir vernünftigerweise annehmen, dass Sie diese Bedingungen verletzt haben, ein Risiko für Nutzer oder Plattformen geschaffen haben oder dies aus Sicherheits-, Rechts- oder Betriebsgründen erforderlich ist. Sie können die Nutzung unserer Dienste jederzeit einstellen. Diese Bedingungen unterliegen dem Recht, das auf den Betreiber des jeweiligen Dienstes anwendbar ist, unbeschadet zwingender Verbraucherschutzvorschriften Ihres Wohnsitzlandes. Für rechtliche Mitteilungen, rechtebezogene Anfragen, Supportfälle oder geschäftliche Anfragen nutzen Sie bitte die auf unserer Website veröffentlichten Kontaktdaten."
        }
      ],
      disclaimer: "Zuletzt aktualisiert: 19. März 2026."
    }
  },

  fr: {
    seo: {
      privacyTitle: "Politique de confidentialité — StoopidCartoons",
      privacyDescription: "Informations de confidentialité pour le site StoopidCartoons, les applications Android, les jeux et les futures applications iOS.",
      termsTitle: "Conditions d’utilisation — StoopidCartoons",
      termsDescription: "Conditions applicables au site StoopidCartoons, aux applications, aux jeux, aux contenus numériques et aux services associés."
    },
    privacy: privacyTranslation("fr"),
    terms: {
      title: "Conditions d’utilisation",
      intro: "Ces Conditions d’utilisation régissent votre accès et votre utilisation du site StoopidCartoons, des applications, des jeux, des contenus numériques, des fiches de store et des services associés.",
      sections: [
        {
          title: "Acceptation et champ d’application",
          body: "En accédant à notre site, à nos applications, à nos jeux ou à nos services associés, vous acceptez d’être lié par les présentes Conditions ainsi que par toute règle spécifique au produit, condition de store, standard communautaire ou condition d’achat applicable à un service particulier. Si vous n’êtes pas d’accord, n’utilisez pas le service."
        },
        {
          title: "Éligibilité, comptes et responsabilités de l’utilisateur",
          body: "Vous êtes responsable d’utiliser nos services de manière licite et de sécuriser vos identifiants de compte, vos appareils et vos moyens de paiement. Si un service nécessite un compte, les informations fournies doivent être exactes et vous ne devez pas usurper l’identité d’une autre personne, accéder au compte d’un autre utilisateur sans autorisation ou contourner des restrictions d’accès. Si vous utilisez le service au nom d’une entité, vous déclarez avoir le pouvoir de l’engager."
        },
        {
          title: "Licences, stores, abonnements et achats",
          body: "Sous réserve des présentes Conditions, StoopidCartoons vous accorde une licence limitée, non exclusive, non transférable et révocable pour utiliser nos applications, nos jeux et notre site à des fins personnelles ou internes licites. Les applications distribuées via Google Play, Apple ou d’autres stores peuvent aussi être soumises aux conditions, politiques et exigences techniques de ces stores. Les prix, abonnements, renouvellements automatiques, objets virtuels, remboursements, litiges de facturation et règles de partage familial peuvent varier selon la plateforme et le produit ; lorsque les règles du store contrôlent la transaction, elles s’appliquent également."
        },
        {
          title: "Utilisation acceptable",
          body: "Vous ne devez pas copier, modifier, revendre, aspirer, rétroconcevoir sauf lorsque la loi impérative l’autorise, perturber, surcharger, sonder des vulnérabilités, tricher dans les services, automatiser un accès abusif ou autrement détourner nos services. Vous ne devez pas téléverser de contenu illicite, contrefaisant, malveillant, trompeur ou portant atteinte aux autres utilisateurs, à l’intégrité des plateformes ou à nos opérations."
        },
        {
          title: "Propriété intellectuelle et retours",
          body: "Toutes les marques, logos, illustrations, contenus audio, vidéo et textuels, codes, designs, personnages, éléments de gameplay et autres contenus mis à disposition par StoopidCartoons appartiennent à StoopidCartoons ou à ses concédants et sont protégés par les lois applicables en matière de propriété intellectuelle. Hormis la licence limitée ci-dessus, aucun droit ne vous est concédé. Si vous nous envoyez des retours, idées ou suggestions, vous nous accordez le droit mondial et libre de redevance de les utiliser à toute fin légitime liée au produit ou à l’activité, sans compensation."
        },
        {
          title: "Disponibilité, mises à jour et services tiers",
          body: "Nous pouvons modifier, mettre à jour, suspendre, interrompre ou retirer tout service, fonctionnalité, contenu ou prise en charge de compatibilité à tout moment. Nous ne sommes pas tenus de maintenir une fonctionnalité particulière, un mode en ligne, un classement, des données de sauvegarde ou une rétrocompatibilité, sauf si la loi l’exige ou si cela est expressément indiqué dans une offre produit. Nos services peuvent renvoyer vers ou interagir avec des sites, stores, prestataires de paiement, outils d’analyse ou services de plateforme tiers, et nous ne sommes pas responsables des services tiers que nous ne contrôlons pas."
        },
        {
          title: "Exclusions de garantie et limitation de responsabilité",
          body: "Dans toute la mesure permise par la loi, nos services sont fournis 'en l’état' et 'selon disponibilité', sans garantie d’aucune sorte, expresse, implicite ou légale. Dans toute la mesure permise par la loi, StoopidCartoons, ses sociétés affiliées, concédants et prestataires ne pourront être tenus responsables des dommages indirects, accessoires, spéciaux, consécutifs, exemplaires ou punitifs, ni des pertes de bénéfices, revenus, données, clientèle ou opportunités commerciales liées à l’utilisation des services. Rien dans les présentes Conditions n’exclut ni ne limite une responsabilité qui ne peut être exclue ou limitée en vertu du droit applicable."
        },
        {
          title: "Résiliation, droit applicable et contact",
          body: "Nous pouvons suspendre ou résilier l’accès à un service si nous estimons raisonnablement que vous avez violé ces Conditions, créé un risque pour les utilisateurs ou les plateformes, ou lorsque cela est nécessaire pour des raisons de sécurité, juridiques ou opérationnelles. Vous pouvez cesser d’utiliser nos services à tout moment. Ces Conditions sont régies par les lois applicables à l’exploitant du service, sans préjudice des protections impératives accordées aux consommateurs dans votre pays de résidence. Pour les notifications légales, demandes liées aux droits, questions de support ou demandes commerciales, utilisez les coordonnées publiées sur notre site."
        }
      ],
      disclaimer: "Dernière mise à jour : 19 mars 2026."
    }
  },

  it: {
    seo: {
      privacyTitle: "Privacy Policy — StoopidCartoons",
      privacyDescription: "Informazioni sulla privacy per il sito StoopidCartoons, le app Android, i giochi e le future app iOS.",
      termsTitle: "Termini di servizio — StoopidCartoons",
      termsDescription: "Termini applicabili al sito StoopidCartoons, alle app, ai giochi, ai contenuti digitali e ai servizi correlati."
    },
    privacy: privacyTranslation("it"),
    terms: {
      title: "Termini di servizio",
      intro: "Questi Termini di servizio disciplinano l’accesso e l’uso del sito StoopidCartoons, delle app, dei giochi, dei contenuti digitali, delle pagine store e dei servizi correlati.",
      sections: [
        {
          title: "Accettazione e ambito",
          body: "Accedendo o utilizzando il nostro sito web, le nostre app, i nostri giochi o i servizi correlati, accetti di essere vincolato da questi Termini e da eventuali regole specifiche del prodotto, termini dello store, standard della community o condizioni di acquisto applicabili a un particolare servizio. Se non sei d’accordo, non utilizzare il servizio."
        },
        {
          title: "Idoneità, account e responsabilità dell’utente",
          body: "Sei responsabile dell’uso lecito dei nostri servizi e della sicurezza di credenziali di account, dispositivi e metodi di pagamento. Se un servizio richiede un account, le informazioni fornite devono essere accurate e non devi impersonare un’altra persona, accedere all’account di un altro utente senza autorizzazione o aggirare restrizioni di accesso. Se utilizzi il servizio per conto di un’entità, dichiari di avere l’autorità per vincolare tale entità."
        },
        {
          title: "Licenze, store, abbonamenti e acquisti",
          body: "Nel rispetto di questi Termini, StoopidCartoons ti concede una licenza limitata, non esclusiva, non trasferibile e revocabile per utilizzare le nostre app, i nostri giochi e il nostro sito per uso personale o interno lecito. Le app distribuite tramite Google Play, Apple o altri store possono essere soggette anche ai termini, alle policy e ai requisiti tecnici di tali store. Prezzi, abbonamenti, rinnovi automatici, beni virtuali, rimborsi, contestazioni di addebito e regole di condivisione familiare possono variare in base alla piattaforma e al prodotto e, quando le regole dello store disciplinano la transazione, si applicano anch’esse."
        },
        {
          title: "Uso consentito",
          body: "Non devi copiare, modificare, rivendere, effettuare scraping, fare reverse engineering salvo quanto consentito da norme imperative, interrompere, sovraccaricare, testare vulnerabilità, barare nei servizi, automatizzare accessi abusivi o comunque abusare dei nostri servizi. Non devi caricare contenuti illeciti, lesivi di diritti, malware, contenuti ingannevoli o qualsiasi cosa che interferisca con altri utenti, con l’integrità delle piattaforme o con le nostre operazioni."
        },
        {
          title: "Proprietà intellettuale e feedback",
          body: "Tutti i marchi, loghi, artwork, audio, video, testi, codice, design, personaggi, elementi di gameplay e altri contenuti messi a disposizione da StoopidCartoons sono di proprietà di StoopidCartoons o dei suoi licenzianti e sono protetti dalle leggi applicabili sulla proprietà intellettuale. Salvo la licenza limitata sopra indicata, non ti viene concesso alcun altro diritto. Se ci invii feedback, idee o suggerimenti, ci concedi un diritto mondiale e gratuito di utilizzarli per qualsiasi scopo lecito di prodotto o di business, senza compenso."
        },
        {
          title: "Disponibilità, aggiornamenti e servizi di terzi",
          body: "Possiamo modificare, aggiornare, sospendere, interrompere o rimuovere in qualsiasi momento qualsiasi servizio, funzione, contenuto o supporto di compatibilità. Non siamo obbligati a mantenere una determinata funzione, modalità online, classifica, dato di salvataggio o retrocompatibilità, salvo quanto richiesto dalla legge o espressamente dichiarato in un’offerta di prodotto. I nostri servizi possono collegarsi o interoperare con siti web, store, fornitori di pagamento, strumenti di analisi o servizi di piattaforma di terzi, e non siamo responsabili per servizi di terzi che non controlliamo."
        },
        {
          title: "Esclusioni di garanzia e limitazione di responsabilità",
          body: "Nella misura massima consentita dalla legge, i nostri servizi sono forniti 'così come sono' e 'secondo disponibilità' senza garanzie di alcun tipo, espresse, implicite o previste dalla legge. Nella misura massima consentita dalla legge, StoopidCartoons e le sue affiliate, licenzianti e fornitori di servizi non saranno responsabili per danni indiretti, incidentali, speciali, consequenziali, esemplari o punitivi, né per perdita di profitti, ricavi, dati, avviamento o opportunità commerciali derivanti o connessi all’uso dei servizi. Nulla in questi Termini esclude o limita responsabilità che non possono essere escluse o limitate ai sensi della legge applicabile."
        },
        {
          title: "Risoluzione, legge applicabile e contatti",
          body: "Possiamo sospendere o interrompere l’accesso a un servizio se riteniamo ragionevolmente che tu abbia violato questi Termini, creato un rischio per utenti o piattaforme o se ciò è necessario per motivi di sicurezza, legali o operativi. Puoi smettere di utilizzare i nostri servizi in qualsiasi momento. Questi Termini sono regolati dalla legge applicabile all’operatore del servizio, fatti salvi eventuali diritti inderogabili dei consumatori previsti nel tuo paese di residenza. Per comunicazioni legali, richieste relative ai diritti, questioni di supporto o richieste commerciali, usa i contatti pubblicati sul nostro sito."
        }
      ],
      disclaimer: "Ultimo aggiornamento: 19 marzo 2026."
    }
  },

  es: {
    seo: {
      privacyTitle: "Política de privacidad — StoopidCartoons",
      privacyDescription: "Información de privacidad para el sitio de StoopidCartoons, las apps Android, los juegos y las futuras apps iOS.",
      termsTitle: "Términos del servicio — StoopidCartoons",
      termsDescription: "Términos aplicables al sitio de StoopidCartoons, las apps, los juegos, el contenido digital y los servicios relacionados."
    },
    privacy: privacyTranslation("es"),
    terms: {
      title: "Términos del servicio",
      intro: "Estos Términos del servicio regulan tu acceso y uso del sitio web de StoopidCartoons, las apps, los juegos, el contenido digital, las fichas de tienda y los servicios relacionados.",
      sections: [
        { title: "Aceptación y alcance", body: "Al acceder o utilizar nuestro sitio web, apps, juegos o servicios relacionados, aceptas quedar sujeto a estos Términos y a cualquier regla específica del producto, términos de la tienda, normas de la comunidad o condiciones de compra aplicables a un servicio concreto. Si no estás de acuerdo, no utilices el servicio." },
        { title: "Elegibilidad, cuentas y responsabilidades del usuario", body: "Eres responsable de utilizar nuestros servicios de forma legal y de mantener seguras tus credenciales de cuenta, dispositivos y métodos de pago. Si un servicio requiere una cuenta, la información que proporciones debe ser exacta y no debes suplantar a otra persona, acceder a la cuenta de otro usuario sin permiso ni intentar eludir restricciones de acceso. Si utilizas el servicio en nombre de una entidad, declaras que tienes autoridad para vincular a esa entidad." },
        { title: "Licencias, tiendas, suscripciones y compras", body: "Sujeto a estos Términos, StoopidCartoons te concede una licencia limitada, no exclusiva, intransferible y revocable para usar nuestras apps, juegos y sitio web con fines personales o internos y legales. Las apps distribuidas a través de Google Play, Apple u otras tiendas también pueden estar sujetas a los términos, políticas y requisitos técnicos de esas tiendas. Los precios, suscripciones, renovaciones automáticas, artículos virtuales, reembolsos, disputas de facturación y normas de compartición familiar pueden variar según la plataforma y el producto, y cuando las reglas de la tienda controlen la transacción, esas reglas también se aplican." },
        { title: "Uso aceptable", body: "No debes copiar, modificar, revender, extraer, realizar ingeniería inversa salvo cuando la ley imperativa lo permita, interrumpir, sobrecargar, sondear vulnerabilidades, hacer trampas en los servicios, automatizar accesos abusivos ni utilizar indebidamente nuestros servicios de cualquier otra forma. No debes subir contenido ilegal, infractor, malicioso, engañoso o cualquier cosa que interfiera con otros usuarios, con la integridad de las plataformas o con nuestras operaciones." },
        { title: "Propiedad intelectual y comentarios", body: "Todas las marcas, logotipos, ilustraciones, audio, vídeo, texto, código, diseños, personajes, elementos de jugabilidad y demás contenidos puestos a disposición por StoopidCartoons pertenecen a StoopidCartoons o a sus licenciantes y están protegidos por las leyes aplicables de propiedad intelectual. Salvo por la licencia limitada anterior, no se te concede ningún otro derecho. Si nos envías comentarios, ideas o sugerencias, nos otorgas un derecho mundial y libre de regalías para utilizarlos con cualquier fin legal relacionado con productos o negocio, sin compensación para ti." },
        { title: "Disponibilidad, actualizaciones y servicios de terceros", body: "Podemos modificar, actualizar, suspender, interrumpir o retirar cualquier servicio, función, contenido o soporte de compatibilidad en cualquier momento. No estamos obligados a mantener una función concreta, un modo en línea, una clasificación, datos guardados o compatibilidad con versiones anteriores, salvo que la ley lo exija o se indique expresamente en una oferta del producto. Nuestros servicios pueden enlazar o interoperar con sitios web, tiendas, proveedores de pago, herramientas de análisis o servicios de plataforma de terceros, y no somos responsables de los servicios de terceros que no controlamos." },
        { title: "Exenciones y limitación de responsabilidad", body: "En la máxima medida permitida por la ley, nuestros servicios se proporcionan 'tal cual' y 'según disponibilidad' sin garantías de ningún tipo, ya sean expresas, implícitas o legales. En la máxima medida permitida por la ley, StoopidCartoons y sus afiliadas, licenciantes y proveedores de servicios no serán responsables de daños indirectos, incidentales, especiales, consecuenciales, ejemplares o punitivos, ni de pérdida de beneficios, ingresos, datos, reputación u oportunidades comerciales derivadas o relacionadas con el uso de los servicios. Nada de lo dispuesto en estos Términos excluye o limita una responsabilidad que no pueda excluirse o limitarse conforme a la ley aplicable." },
        { title: "Terminación, ley aplicable y contacto", body: "Podemos suspender o terminar el acceso a cualquier servicio si consideramos razonablemente que has incumplido estos Términos, has creado un riesgo para usuarios o plataformas, o cuando sea necesario por razones de seguridad, legales u operativas. Puedes dejar de usar nuestros servicios en cualquier momento. Estos Términos se rigen por las leyes aplicables al operador del servicio, sin perjuicio de las protecciones obligatorias al consumidor que correspondan en tu país de residencia. Para avisos legales, solicitudes relacionadas con derechos, cuestiones de soporte o consultas comerciales, utiliza los datos de contacto publicados en nuestro sitio web." }
      ],
      disclaimer: "Última actualización: 19 de marzo de 2026."
    }
  },

  pt: {
    seo: {
      privacyTitle: "Política de privacidade — StoopidCartoons",
      privacyDescription: "Informações de privacidade para o site da StoopidCartoons, apps Android, jogos e futuras apps iOS.",
      termsTitle: "Termos de serviço — StoopidCartoons",
      termsDescription: "Termos aplicáveis ao site da StoopidCartoons, apps, jogos, conteúdos digitais e serviços relacionados."
    },
    privacy: privacyTranslation("pt"),
    terms: {
      title: "Termos de serviço",
      intro: "Estes Termos de serviço regulam o teu acesso e uso do site da StoopidCartoons, das apps, dos jogos, dos conteúdos digitais, das páginas de store e dos serviços relacionados.",
      sections: [
        { title: "Aceitação e âmbito", body: "Ao acederes ou utilizares o nosso site, apps, jogos ou serviços relacionados, concordas em ficar vinculado a estes Termos e a quaisquer regras específicas do produto, termos da store, padrões da comunidade ou condições de compra aplicáveis a um serviço em particular. Se não concordares, não deves utilizar o serviço." },
        { title: "Elegibilidade, contas e responsabilidades do utilizador", body: "És responsável por usar os nossos serviços de forma legal e por manter seguras as credenciais da tua conta, os teus dispositivos e métodos de pagamento. Se um serviço exigir conta, a informação fornecida deve ser exata e não deves fazer-te passar por outra pessoa, aceder à conta de outro utilizador sem autorização ou tentar contornar restrições de acesso. Se utilizares o serviço em nome de uma entidade, declaras que tens autoridade para vincular essa entidade." },
        { title: "Licenças, stores, subscrições e compras", body: "Sujeito a estes Termos, a StoopidCartoons concede-te uma licença limitada, não exclusiva, intransmissível e revogável para usar as nossas apps, jogos e site para uso pessoal ou interno lícito. As apps distribuídas através da Google Play, da Apple ou de outras stores podem também estar sujeitas aos termos, políticas e requisitos técnicos dessas stores. Preços, subscrições, renovações automáticas, itens virtuais, reembolsos, litígios de faturação e regras de partilha familiar podem variar consoante a plataforma e o produto e, quando as regras da store controlarem a transação, essas regras também se aplicam." },
        { title: "Uso aceitável", body: "Não deves copiar, modificar, revender, fazer scraping, realizar engenharia inversa salvo quando a lei imperativa o permita, perturbar, sobrecarregar, testar vulnerabilidades, fazer batota nos serviços, automatizar acesso abusivo ou de qualquer outra forma usar indevidamente os nossos serviços. Não deves carregar conteúdo ilegal, violador de direitos, malware, conteúdo enganador ou qualquer coisa que interfira com outros utilizadores, com a integridade das plataformas ou com as nossas operações." },
        { title: "Propriedade intelectual e feedback", body: "Todas as marcas, logótipos, ilustrações, áudio, vídeo, texto, código, designs, personagens, elementos de gameplay e outros conteúdos disponibilizados pela StoopidCartoons pertencem à StoopidCartoons ou aos seus licenciadores e são protegidos pelas leis aplicáveis de propriedade intelectual. Para além da licença limitada acima, não te são concedidos outros direitos. Se nos enviares feedback, ideias ou sugestões, concedes-nos um direito mundial, gratuito e livre de royalties para os usar para qualquer finalidade lícita de produto ou negócio, sem compensação." },
        { title: "Disponibilidade, atualizações e serviços de terceiros", body: "Podemos modificar, atualizar, suspender, descontinuar ou remover qualquer serviço, funcionalidade, conteúdo ou suporte de compatibilidade a qualquer momento. Não somos obrigados a manter qualquer funcionalidade específica, modo online, ranking, dados guardados ou retrocompatibilidade, salvo se a lei o exigir ou se isso for expressamente indicado numa oferta do produto. Os nossos serviços podem ligar-se ou interoperar com websites, stores, prestadores de pagamento, ferramentas de análise ou serviços de plataforma de terceiros, e não somos responsáveis por serviços de terceiros que não controlamos." },
        { title: "Exclusões e limitação de responsabilidade", body: "Na máxima medida permitida por lei, os nossos serviços são fornecidos 'tal como estão' e 'conforme disponíveis', sem garantias de qualquer tipo, expressas, implícitas ou legais. Na máxima medida permitida por lei, a StoopidCartoons e as suas afiliadas, licenciadores e prestadores de serviços não serão responsáveis por danos indiretos, incidentais, especiais, consequenciais, exemplares ou punitivos, nem por perda de lucros, receitas, dados, goodwill ou oportunidades de negócio resultantes ou relacionados com o uso dos serviços. Nada nestes Termos exclui ou limita qualquer responsabilidade que não possa ser excluída ou limitada ao abrigo da lei aplicável." },
        { title: "Cessação, lei aplicável e contacto", body: "Podemos suspender ou terminar o acesso a qualquer serviço se acreditarmos razoavelmente que violaste estes Termos, criaste risco para utilizadores ou plataformas, ou se tal for necessário por motivos de segurança, legais ou operacionais. Podes deixar de usar os nossos serviços a qualquer momento. Estes Termos são regidos pela lei aplicável ao operador do serviço, sem prejuízo das proteções obrigatórias do consumidor que se apliquem no teu país de residência. Para notificações legais, pedidos relacionados com direitos, questões de suporte ou pedidos comerciais, usa os contactos publicados no nosso site." }
      ],
      disclaimer: "Última atualização: 19 de março de 2026."
    }
  },

  sr: {
    seo: {
      privacyTitle: "Политика приватности — StoopidCartoons",
      privacyDescription: "Информације о приватности за StoopidCartoons сајт, Андроид апликације, игре и будуће iOS апликације.",
      termsTitle: "Услови коришћења — StoopidCartoons",
      termsDescription: "Услови који важе за StoopidCartoons сајт, апликације, игре, дигитални садржај и повезане услуге."
    },
    privacy: privacyTranslation("sr"),
    terms: {
      title: "Услови коришћења",
      intro: "Ови Услови коришћења уређују ваш приступ и коришћење StoopidCartoons сајта, апликација, игара, дигиталног садржаја, страница у продавницама и повезаних услуга.",
      sections: [
        { title: "Прихватање и обухват", body: "Приступањем или коришћењем нашег сајта, апликација, игара или повезаних услуга прихватате да вас обавезују ови Услови, као и сва додатна правила специфична за производ, услови продавнице, стандарди заједнице или услови куповине који важе за одређену услугу. Ако се не слажете, немојте користити услугу." },
        { title: "Подобност, налози и одговорности корисника", body: "Одговорни сте да наше услуге користите законито и да чувате безбедност приступних података налога, уређаја и начина плаћања. Ако услуга захтева налог, информације које пружите морају бити тачне и не смете се представљати као друга особа, приступати туђем налогу без дозволе нити покушавати да заобиђете ограничења приступа. Ако услугу користите у име правног лица, изјављујете да имате овлашћење да обавежете то лице." },
        { title: "Лиценце, продавнице, претплате и куповине", body: "У складу са овим Условима, StoopidCartoons вам даје ограничену, неискључиву, непреносиву и опозиву лиценцу да користите наше апликације, игре и сајт за личне или интерне законите сврхе. Апликације које се дистрибуирају преко Google Play-а, Apple-а или других продавница могу такође бити предмет услова, политика и техничких захтева тих продавница. Цене, претплате, аутоматско обнављање, виртуелни предмети, рефундације, спорови око наплате и правила породичног дељења могу се разликовати по платформи и производу, а када правила продавнице уређују трансакцију, примењују се и та правила." },
        { title: "Дозвољено коришћење", body: "Не смете копирати, мењати, препродавати, аутоматски прикупљати садржај, вршити реверзни инжењеринг осим када то обавезно право допушта, ометати, преоптерећивати, испитивати рањивости, варати у услугама, аутоматизовати злоупотребљавајући приступ или на други начин злоупотребљавати наше услуге. Не смете отпремати незаконит садржај, садржај који крши права, злонамерни софтвер, обмањујући садржај или било шта што омета друге кориснике, интегритет платформи или наше пословање." },
        { title: "Интелектуална својина и повратне информације", body: "Сви жигови, логотипи, илустрације, аудио, видео, текст, код, дизајн, ликови, елементи играња и други садржаји које обезбеђује StoopidCartoons припадају StoopidCartoons-у или његовим даваоцима лиценци и заштићени су важећим законима о интелектуалној својини. Осим ограничене лиценце наведене изнад, не додељују вам се друга права. Ако нам пошаљете повратне информације, идеје или предлоге, дајете нам светско, бесплатно право да их користимо у било коју закониту пословну или производну сврху без накнаде." },
        { title: "Доступност, ажурирања и услуге трећих страна", body: "Можемо у било ком тренутку мењати, ажурирати, паузирати, укинути или уклонити било коју услугу, функцију, садржај или подршку компатибилности. Нисмо обавезни да одржавамо одређену функцију, онлајн режим, ранг-листу, сачуване податке или компатибилност уназад, осим ако то закон захтева или је изричито наведено у понуди производа. Наше услуге могу упућивати на или радити са сајтовима, продавницама, пружаоцима плаћања, аналитичким алатима или услугама трећих страна, а за услуге трећих страна које не контролишемо нисмо одговорни." },
        { title: "Одрицање од гаранција и ограничење одговорности", body: "У највећој мери дозвољеној законом, наше услуге пружају се по принципу 'такве какве јесу' и 'у складу са доступношћу', без гаранција било које врсте, изричитих, прећутних или законских. У највећој мери дозвољеној законом, StoopidCartoons и његова повезана лица, даваоци лиценци и пружаоци услуга неће одговарати за посредне, случајне, посебне, последичне, примерене или казнене штете, нити за губитак профита, прихода, података, угледа или пословних прилика насталих из или у вези са коришћењем услуга. Ништа у овим Условима не искључује нити ограничава одговорност која се не може искључити или ограничити према важећем закону." },
        { title: "Престанак, меродавно право и контакт", body: "Можемо суспендовати или прекинути приступ било којој услузи ако разумно верујемо да сте прекршили ове Услове, створили ризик за кориснике или платформе или када је то потребно због безбедносних, правних или оперативних разлога. Можете престати да користите наше услуге у било ком тренутку. Ови Услови уређени су правом које се примењује на оператера услуге, без утицаја на обавезну заштиту потрошача која важи у вашој земљи пребивалишта. За правна обавештења, захтеве у вези са правима, подршку или пословне упите користите контакт податке објављене на нашем сајту." }
      ],
      disclaimer: "Последње ажурирање: 19. март 2026."
    }
  },

  hr: {
    seo: {
      privacyTitle: "Pravila privatnosti — StoopidCartoons",
      privacyDescription: "Informacije o privatnosti za StoopidCartoons web stranicu, Android aplikacije, igre i buduće iOS aplikacije.",
      termsTitle: "Uvjeti korištenja — StoopidCartoons",
      termsDescription: "Uvjeti koji vrijede za StoopidCartoons web stranicu, aplikacije, igre, digitalni sadržaj i povezane usluge."
    },
    privacy: privacyTranslation("hr"),
    terms: {
      title: "Uvjeti korištenja",
      intro: "Ovi Uvjeti korištenja uređuju vaš pristup i korištenje StoopidCartoons web stranice, aplikacija, igara, digitalnog sadržaja, stranica u trgovinama i povezanih usluga.",
      sections: [
        { title: "Prihvaćanje i opseg", body: "Pristupanjem ili korištenjem naše web stranice, aplikacija, igara ili povezanih usluga prihvaćate da vas obvezuju ovi Uvjeti te sva dodatna pravila specifična za proizvod, uvjeti trgovine, standardi zajednice ili uvjeti kupnje koji vrijede za određenu uslugu. Ako se ne slažete, nemojte koristiti uslugu." },
        { title: "Podobnost, računi i odgovornosti korisnika", body: "Odgovorni ste za zakonito korištenje naših usluga te za sigurnost vjerodajnica računa, uređaja i načina plaćanja. Ako usluga zahtijeva račun, informacije koje pružite moraju biti točne i ne smijete se predstavljati kao druga osoba, pristupati računu drugog korisnika bez dopuštenja niti pokušavati zaobići ograničenja pristupa. Ako uslugu koristite u ime pravne osobe, izjavljujete da imate ovlast obvezati tu osobu." },
        { title: "Licence, trgovine, pretplate i kupnje", body: "U skladu s ovim Uvjetima, StoopidCartoons vam daje ograničenu, neisključivu, neprenosivu i opozivu licencu za korištenje naših aplikacija, igara i web stranice u osobne ili interne zakonite svrhe. Aplikacije distribuirane putem Google Playa, Applea ili drugih trgovina mogu također podlijegati uvjetima, pravilima i tehničkim zahtjevima tih trgovina. Cijene, pretplate, automatska obnova, virtualni predmeti, povrati novca, sporovi oko naplate i pravila obiteljskog dijeljenja mogu se razlikovati ovisno o platformi i proizvodu, a kada pravila trgovine uređuju transakciju, primjenjuju se i ta pravila." },
        { title: "Dopušteno korištenje", body: "Ne smijete kopirati, mijenjati, preprodavati, automatizirano prikupljati sadržaj, raditi reverzni inženjering osim kada to obvezno pravo dopušta, ometati, preopterećivati, ispitivati ranjivosti, varati u uslugama, automatizirati zloupotrebljavajući pristup ili na drugi način zloupotrebljavati naše usluge. Ne smijete učitavati nezakonit sadržaj, sadržaj koji krši prava, zlonamjerni softver, obmanjujući sadržaj ili bilo što što ometa druge korisnike, integritet platformi ili naše poslovanje." },
        { title: "Intelektualno vlasništvo i povratne informacije", body: "Svi žigovi, logotipi, ilustracije, audio, video, tekst, kod, dizajni, likovi, elementi igranja i drugi sadržaji koje stavlja na raspolaganje StoopidCartoons pripadaju StoopidCartoonsu ili njegovim davateljima licenci i zaštićeni su primjenjivim zakonima o intelektualnom vlasništvu. Osim ograničene licence gore navedene, ne dodjeljuju vam se druga prava. Ako nam pošaljete povratne informacije, ideje ili prijedloge, dajete nam svjetsko, besplatno pravo korištenja za bilo koju zakonitu poslovnu ili proizvodnu svrhu, bez naknade." },
        { title: "Dostupnost, ažuriranja i usluge trećih strana", body: "Možemo u bilo kojem trenutku mijenjati, ažurirati, privremeno obustaviti, ukinuti ili ukloniti bilo koju uslugu, funkcionalnost, sadržaj ili podršku kompatibilnosti. Nismo obvezni održavati određenu funkcionalnost, online način rada, rang-ljestvicu, spremljene podatke ili kompatibilnost unatrag, osim ako to zakon zahtijeva ili je izričito navedeno u ponudi proizvoda. Naše usluge mogu sadržavati poveznice na web stranice, trgovine, pružatelje plaćanja, analitičke alate ili usluge platforme trećih strana ili s njima surađivati, a za usluge trećih strana koje ne kontroliramo ne odgovaramo." },
        { title: "Odricanje od jamstava i ograničenje odgovornosti", body: "U najvećoj mjeri dopuštenoj zakonom, naše usluge pružaju se po načelu 'takve kakve jesu' i 'ovisno o dostupnosti', bez jamstava bilo koje vrste, izričitih, prešutnih ili zakonskih. U najvećoj mjeri dopuštenoj zakonom, StoopidCartoons i njegova povezana društva, davatelji licenci i pružatelji usluga neće odgovarati za neizravne, slučajne, posebne, posljedične, primjerene ili kaznene štete, niti za gubitak dobiti, prihoda, podataka, ugleda ili poslovnih prilika koji proizlaze iz korištenja usluga ili su s njim povezani. Ništa u ovim Uvjetima ne isključuje niti ograničava odgovornost koja se ne može isključiti ili ograničiti prema važećem pravu." },
        { title: "Prestanak, mjerodavno pravo i kontakt", body: "Možemo suspendirati ili prekinuti pristup bilo kojoj usluzi ako razumno vjerujemo da ste prekršili ove Uvjete, stvorili rizik za korisnike ili platforme ili kada je to potrebno zbog sigurnosnih, pravnih ili operativnih razloga. Možete prestati koristiti naše usluge u bilo kojem trenutku. Ovi Uvjeti uređeni su pravom koje se primjenjuje na operatera usluge, ne dovodeći u pitanje obveznu zaštitu potrošača koja vrijedi u vašoj državi prebivališta. Za pravne obavijesti, zahtjeve povezane s pravima, podršku ili poslovne upite koristite kontakt podatke objavljene na našoj web stranici." }
      ],
      disclaimer: "Zadnje ažuriranje: 19. ožujka 2026."
    }
  },

  nl: {
    seo: {
      privacyTitle: "Privacybeleid — StoopidCartoons",
      privacyDescription: "Privacy-informatie voor de StoopidCartoons-website, Android-apps, games en toekomstige iOS-apps.",
      termsTitle: "Servicevoorwaarden — StoopidCartoons",
      termsDescription: "Voorwaarden die van toepassing zijn op de StoopidCartoons-website, apps, games, digitale content en gerelateerde diensten."
    },
    privacy: privacyTranslation("nl"),
    terms: {
      title: "Servicevoorwaarden",
      intro: "Deze Servicevoorwaarden regelen je toegang tot en gebruik van de StoopidCartoons-website, apps, games, digitale inhoud, storevermeldingen en gerelateerde diensten.",
      sections: [
        { title: "Aanvaarding en reikwijdte", body: "Door onze website, apps, games of gerelateerde diensten te bezoeken of te gebruiken, ga je akkoord met deze Voorwaarden en met alle aanvullende productspecifieke regels, storevoorwaarden, communitynormen of aankoopvoorwaarden die van toepassing zijn op een bepaalde dienst. Als je niet akkoord gaat, mag je de dienst niet gebruiken." },
        { title: "Toelaatbaarheid, accounts en verantwoordelijkheden van gebruikers", body: "Je bent verantwoordelijk voor het rechtmatig gebruiken van onze diensten en voor het beveiligen van accountgegevens, apparaten en betaalmethoden. Als een dienst een account vereist, moet de door jou verstrekte informatie juist zijn en mag je je niet voordoen als iemand anders, zonder toestemming toegang krijgen tot het account van een andere gebruiker of proberen toegangsbeperkingen te omzeilen. Als je de dienst gebruikt namens een organisatie, verklaar je dat je bevoegd bent die organisatie te binden." },
        { title: "Licenties, stores, abonnementen en aankopen", body: "Onder deze Voorwaarden verleent StoopidCartoons je een beperkte, niet-exclusieve, niet-overdraagbare en herroepbare licentie om onze apps, games en website te gebruiken voor persoonlijk of intern rechtmatig gebruik. Apps die via Google Play, Apple of andere stores worden verspreid, kunnen ook onderworpen zijn aan de voorwaarden, beleidsregels en technische eisen van die stores. Prijzen, abonnementen, automatische verlenging, virtuele items, terugbetalingen, factureringsgeschillen en gezinsdeelregels kunnen per platform en product verschillen en wanneer de regels van de store de transactie beheersen, zijn die regels eveneens van toepassing." },
        { title: "Toegestaan gebruik", body: "Je mag onze diensten niet kopiëren, wijzigen, doorverkopen, scrapen, reverse engineeren behalve waar dwingend recht dit toestaat, verstoren, overbelasten, kwetsbaarheden onderzoeken, valsspelen binnen de diensten, misbruikmakende geautomatiseerde toegang inzetten of onze diensten op andere wijze misbruiken. Je mag geen onwettige inhoud, inbreukmakend materiaal, malware, misleidende inhoud of iets anders uploaden dat andere gebruikers, de integriteit van platforms of onze bedrijfsvoering verstoort." },
        { title: "Intellectuele eigendom en feedback", body: "Alle handelsmerken, logo’s, illustraties, audio, video, tekst, code, ontwerpen, personages, gameplay-elementen en andere inhoud die door StoopidCartoons beschikbaar wordt gesteld, zijn eigendom van StoopidCartoons of zijn licentiegevers en worden beschermd door toepasselijke intellectuele-eigendomswetten. Behalve de beperkte licentie hierboven worden je geen andere rechten verleend. Als je ons feedback, ideeën of suggesties stuurt, verleen je ons een wereldwijde, royaltyvrije bevoegdheid om die te gebruiken voor elk rechtmatig product- of zakelijk doel zonder vergoeding." },
        { title: "Beschikbaarheid, updates en diensten van derden", body: "Wij kunnen op elk moment elke dienst, functie, inhoud of compatibiliteitsondersteuning wijzigen, updaten, opschorten, beëindigen of verwijderen. Wij zijn niet verplicht een specifieke functie, online modus, ranglijst, opgeslagen gegevens of achterwaartse compatibiliteit te onderhouden, tenzij de wet dat vereist of dat uitdrukkelijk in een productaanbod is vermeld. Onze diensten kunnen linken naar of samenwerken met websites, stores, betaalproviders, analysetools of platformdiensten van derden, en wij zijn niet verantwoordelijk voor diensten van derden waarover wij geen controle hebben." },
        { title: "Disclaimers en beperking van aansprakelijkheid", body: "Voor zover maximaal toegestaan door de wet worden onze diensten geleverd 'zoals ze zijn' en 'zoals beschikbaar', zonder enige garanties van welke aard dan ook, uitdrukkelijk, impliciet of wettelijk. Voor zover maximaal toegestaan door de wet zijn StoopidCartoons en zijn gelieerde ondernemingen, licentiegevers en dienstverleners niet aansprakelijk voor indirecte, incidentele, bijzondere, gevolg-, voorbeeldige of punitieve schade, noch voor verlies van winst, omzet, gegevens, goodwill of zakelijke kansen die voortvloeien uit of verband houden met het gebruik van de diensten. Niets in deze Voorwaarden sluit aansprakelijkheid uit of beperkt deze wanneer dat onder toepasselijk recht niet is toegestaan." },
        { title: "Beëindiging, toepasselijk recht en contact", body: "Wij kunnen de toegang tot een dienst opschorten of beëindigen als wij redelijkerwijs menen dat je deze Voorwaarden hebt geschonden, risico hebt gecreëerd voor gebruikers of platforms, of wanneer dit nodig is om veiligheids-, juridische of operationele redenen. Je kunt op elk moment stoppen met het gebruik van onze diensten. Op deze Voorwaarden is het recht van toepassing dat geldt voor de exploitant van de dienst, onverminderd verplichte consumentenbescherming die in jouw land van verblijf geldt. Gebruik voor juridische kennisgevingen, rechtenverzoeken, supportkwesties of zakelijke vragen de contactgegevens die op onze website zijn gepubliceerd." }
      ],
      disclaimer: "Laatst bijgewerkt: 19 maart 2026."
    }
  },

  pl: {
    seo: {
      privacyTitle: "Polityka prywatności — StoopidCartoons",
      privacyDescription: "Informacje o prywatności dla strony StoopidCartoons, aplikacji Android, gier i przyszłych aplikacji iOS.",
      termsTitle: "Warunki korzystania — StoopidCartoons",
      termsDescription: "Warunki dotyczące strony StoopidCartoons, aplikacji, gier, treści cyfrowych i usług powiązanych."
    },
    privacy: privacyTranslation("pl"),
    terms: {
      title: "Warunki korzystania",
      intro: "Niniejsze Warunki korzystania regulują dostęp do strony internetowej StoopidCartoons, aplikacji, gier, treści cyfrowych, kart produktów w sklepach i usług powiązanych oraz korzystanie z nich.",
      sections: [
        { title: "Akceptacja i zakres", body: "Uzyskując dostęp do naszej strony internetowej, aplikacji, gier lub usług powiązanych albo korzystając z nich, zgadzasz się być związanym niniejszymi Warunkami oraz wszelkimi dodatkowymi zasadami dotyczącymi konkretnego produktu, warunkami sklepu, standardami społeczności lub warunkami zakupu mającymi zastosowanie do danej usługi. Jeśli się nie zgadzasz, nie korzystaj z usługi." },
        { title: "Uprawnienie, konta i obowiązki użytkownika", body: "Jesteś odpowiedzialny za zgodne z prawem korzystanie z naszych usług oraz za bezpieczeństwo danych logowania do konta, urządzeń i metod płatności. Jeśli usługa wymaga konta, podawane informacje muszą być prawidłowe, a Ty nie możesz podszywać się pod inną osobę, uzyskiwać dostępu do konta innego użytkownika bez zgody ani próbować omijać ograniczeń dostępu. Jeżeli korzystasz z usługi w imieniu podmiotu, oświadczasz, że masz uprawnienie do związania tego podmiotu." },
        { title: "Licencje, sklepy, subskrypcje i zakupy", body: "Z zastrzeżeniem niniejszych Warunków StoopidCartoons udziela Ci ograniczonej, niewyłącznej, niezbywalnej i odwołalnej licencji na korzystanie z naszych aplikacji, gier i strony internetowej do osobistego lub wewnętrznego zgodnego z prawem użytku. Aplikacje dystrybuowane przez Google Play, Apple lub inne sklepy mogą również podlegać warunkom, politykom i wymaganiom technicznym tych sklepów. Ceny, subskrypcje, automatyczne odnawianie, przedmioty wirtualne, zwroty, spory rozliczeniowe i zasady udostępniania rodzinnego mogą różnić się w zależności od platformy i produktu, a tam, gdzie zasady sklepu regulują transakcję, mają one również zastosowanie." },
        { title: "Dozwolone korzystanie", body: "Nie wolno kopiować, modyfikować, odsprzedawać, scrapować, dokonywać inżynierii wstecznej z wyjątkiem przypadków dozwolonych przez bezwzględnie obowiązujące prawo, zakłócać, przeciążać, badać podatności, oszukiwać w usługach, automatyzować nadużywającego dostępu ani w inny sposób nadużywać naszych usług. Nie wolno przesyłać treści niezgodnych z prawem, naruszających prawa, złośliwego oprogramowania, treści wprowadzających w błąd ani czegokolwiek, co zakłóca innych użytkowników, integralność platform lub nasze działania." },
        { title: "Własność intelektualna i opinie", body: "Wszystkie znaki towarowe, logo, grafiki, audio, wideo, tekst, kod, projekty, postacie, elementy rozgrywki i inne treści udostępniane przez StoopidCartoons należą do StoopidCartoons lub jego licencjodawców i są chronione przez obowiązujące przepisy dotyczące własności intelektualnej. Poza ograniczoną licencją wskazaną powyżej nie są Ci udzielane żadne inne prawa. Jeśli przesyłasz nam opinie, pomysły lub sugestie, udzielasz nam światowego, nieodpłatnego prawa do ich wykorzystania w dowolnym zgodnym z prawem celu biznesowym lub produktowym bez wynagrodzenia." },
        { title: "Dostępność, aktualizacje i usługi podmiotów trzecich", body: "Możemy w dowolnym momencie zmienić, zaktualizować, zawiesić, zakończyć lub usunąć dowolną usługę, funkcję, treść lub wsparcie zgodności. Nie jesteśmy zobowiązani do utrzymywania określonej funkcji, trybu online, rankingu, zapisów gry ani zgodności wstecznej, chyba że wymaga tego prawo lub zostało to wyraźnie wskazane w ofercie produktu. Nasze usługi mogą zawierać linki do stron internetowych, sklepów, dostawców płatności, narzędzi analitycznych lub usług platform podmiotów trzecich albo z nimi współpracować, a my nie ponosimy odpowiedzialności za usługi stron trzecich, których nie kontrolujemy." },
        { title: "Wyłączenia gwarancji i ograniczenie odpowiedzialności", body: "W maksymalnym zakresie dozwolonym przez prawo nasze usługi są udostępniane 'tak jak są' i 'w miarę dostępności' bez jakichkolwiek gwarancji, wyraźnych, dorozumianych lub ustawowych. W maksymalnym zakresie dozwolonym przez prawo StoopidCartoons oraz jego podmioty powiązane, licencjodawcy i usługodawcy nie ponoszą odpowiedzialności za szkody pośrednie, uboczne, szczególne, następcze, przykładowe lub karne ani za utratę zysków, przychodów, danych, renomy lub możliwości biznesowych wynikających z korzystania z usług lub z nim związanych. Nic w niniejszych Warunkach nie wyłącza ani nie ogranicza odpowiedzialności, której nie można wyłączyć lub ograniczyć na mocy obowiązującego prawa." },
        { title: "Rozwiązanie, prawo właściwe i kontakt", body: "Możemy zawiesić lub zakończyć dostęp do dowolnej usługi, jeśli zasadnie uznamy, że naruszyłeś niniejsze Warunki, stworzyłeś ryzyko dla użytkowników lub platform albo gdy jest to wymagane ze względów bezpieczeństwa, prawnych lub operacyjnych. Możesz w dowolnym momencie zaprzestać korzystania z naszych usług. Niniejsze Warunki podlegają prawu właściwemu dla operatora usługi, bez uszczerbku dla bezwzględnie obowiązujących praw konsumenta w Twoim kraju zamieszkania. W sprawie zawiadomień prawnych, żądań związanych z prawami, kwestii wsparcia lub zapytań biznesowych użyj danych kontaktowych opublikowanych na naszej stronie." }
      ],
      disclaimer: "Ostatnia aktualizacja: 19 marca 2026 r."
    }
  },

  ro: {
    seo: {
      privacyTitle: "Politica de confidențialitate — StoopidCartoons",
      privacyDescription: "Informații despre confidențialitate pentru site-ul StoopidCartoons, aplicațiile Android, jocurile și viitoarele aplicații iOS.",
      termsTitle: "Termeni de utilizare — StoopidCartoons",
      termsDescription: "Termeni aplicabili site-ului StoopidCartoons, aplicațiilor, jocurilor, conținutului digital și serviciilor conexe."
    },
    privacy: privacyTranslation("ro"),
    terms: {
      title: "Termeni de utilizare",
      intro: "Acești Termeni de utilizare reglementează accesul dumneavoastră la site-ul StoopidCartoons, aplicații, jocuri, conținut digital, pagini din magazine și servicii conexe, precum și utilizarea acestora.",
      sections: [
        { title: "Acceptare și domeniu de aplicare", body: "Prin accesarea sau utilizarea site-ului nostru, a aplicațiilor, jocurilor sau serviciilor conexe, sunteți de acord să respectați acești Termeni, precum și orice reguli specifice produsului, condiții ale magazinului, standarde ale comunității sau condiții de cumpărare aplicabile unui anumit serviciu. Dacă nu sunteți de acord, nu utilizați serviciul." },
        { title: "Eligibilitate, conturi și responsabilități ale utilizatorului", body: "Sunteți responsabil să utilizați serviciile noastre în mod legal și să păstrați în siguranță credențialele contului, dispozitivele și metodele de plată. Dacă un serviciu necesită cont, informațiile furnizate trebuie să fie corecte și nu trebuie să vă dați drept altă persoană, să accesați contul altui utilizator fără permisiune sau să încercați să ocoliți restricțiile de acces. Dacă utilizați serviciul în numele unei entități, declarați că aveți autoritatea de a obliga acea entitate." },
        { title: "Licențe, magazine, abonamente și achiziții", body: "Sub rezerva acestor Termeni, StoopidCartoons vă acordă o licență limitată, neexclusivă, netransferabilă și revocabilă pentru a utiliza aplicațiile, jocurile și site-ul nostru în scop personal sau intern legal. Aplicațiile distribuite prin Google Play, Apple sau alte magazine pot fi, de asemenea, supuse termenilor, politicilor și cerințelor tehnice ale acelor magazine. Prețurile, abonamentele, reînnoirea automată, articolele virtuale, rambursările, disputele de facturare și regulile de partajare în familie pot varia în funcție de platformă și produs, iar acolo unde regulile magazinului controlează tranzacția, acele reguli se aplică, de asemenea." },
        { title: "Utilizare acceptabilă", body: "Nu trebuie să copiați, modificați, revindeți, extrageți date, faceți inginerie inversă cu excepția cazului în care legea imperativă o permite, perturbați, supraîncărcați, testați vulnerabilități, trișați în servicii, automatizați acces abuziv sau să abuzați în alt mod de serviciile noastre. Nu trebuie să încărcați conținut ilegal, care încalcă drepturi, malware, conținut înșelător sau orice altceva care interferează cu alți utilizatori, cu integritatea platformelor sau cu operațiunile noastre." },
        { title: "Proprietate intelectuală și feedback", body: "Toate mărcile, logo-urile, grafica, audio, video, textul, codul, designurile, personajele, elementele de gameplay și alte conținuturi puse la dispoziție de StoopidCartoons aparțin StoopidCartoons sau licențiatorilor săi și sunt protejate de legile aplicabile privind proprietatea intelectuală. Cu excepția licenței limitate de mai sus, nu vă sunt acordate alte drepturi. Dacă ne trimiteți feedback, idei sau sugestii, ne acordați un drept mondial, gratuit, de a le folosi în orice scop legal de produs sau de business, fără compensație." },
        { title: "Disponibilitate, actualizări și servicii terțe", body: "Putem modifica, actualiza, suspenda, întrerupe sau elimina orice serviciu, funcție, conținut sau suport de compatibilitate în orice moment. Nu avem obligația de a menține o anumită funcție, un anumit mod online, clasament, date salvate sau compatibilitate retroactivă, cu excepția cazului în care legea o cere sau este prevăzut în mod expres într-o ofertă de produs. Serviciile noastre pot face trimitere la sau pot interopera cu site-uri web, magazine, furnizori de plăți, instrumente de analiză sau servicii de platformă ale unor terți, iar noi nu suntem responsabili pentru servicii terțe pe care nu le controlăm." },
        { title: "Declinări și limitarea răspunderii", body: "În măsura maximă permisă de lege, serviciile noastre sunt furnizate 'ca atare' și 'în funcție de disponibilitate', fără garanții de niciun fel, exprese, implicite sau prevăzute de lege. În măsura maximă permisă de lege, StoopidCartoons și afiliații săi, licențiatorii și furnizorii de servicii nu vor fi răspunzători pentru daune indirecte, incidentale, speciale, consecutive, exemplare sau punitive și nici pentru pierderea de profit, venituri, date, reputație sau oportunități de afaceri rezultând din sau legate de utilizarea serviciilor. Nimic din acești Termeni nu exclude sau limitează o răspundere care nu poate fi exclusă sau limitată în temeiul legii aplicabile." },
        { title: "Încetare, lege aplicabilă și contact", body: "Putem suspenda sau înceta accesul la orice serviciu dacă apreciem în mod rezonabil că ați încălcat acești Termeni, ați creat un risc pentru utilizatori sau platforme sau dacă acest lucru este necesar din motive de securitate, legale sau operaționale. Puteți înceta să utilizați serviciile noastre în orice moment. Acești Termeni sunt guvernați de legea aplicabilă operatorului serviciului, fără a aduce atingere protecțiilor obligatorii ale consumatorilor care se aplică în țara dumneavoastră de reședință. Pentru notificări legale, solicitări legate de drepturi, probleme de suport sau cereri comerciale, utilizați datele de contact publicate pe site-ul nostru." }
      ],
      disclaimer: "Ultima actualizare: 19 martie 2026."
    }
  }
} as const;
