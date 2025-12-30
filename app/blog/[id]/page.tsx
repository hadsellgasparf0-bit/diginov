import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingParticles } from "@/components/floating-particles"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

const articles = [
  {
    id: 1,
    title: "Les tendances cybersécurité en 2025",
    excerpt:
      "Découvrez les principales menaces et les meilleures pratiques pour protéger votre entreprise cette année.",
    image: "/cybersecurity-network-protection.jpg",
    category: "Cybersécurité",
    author: "Karim Mansouri",
    date: "15 janvier 2025",
    readTime: "5 min",
    content: `
      <p>La cybersécurité continue d'évoluer rapidement en 2025, avec de nouvelles menaces et des solutions innovantes. Dans cet article, nous explorons les tendances majeures qui façonnent le paysage de la sécurité informatique cette année.</p>

      <h2>1. L'Intelligence Artificielle au service de la cybersécurité</h2>
      <p>L'IA devient un outil essentiel pour détecter et prévenir les cyberattaques. Les systèmes de détection d'intrusion basés sur l'apprentissage automatique peuvent identifier des comportements anormaux en temps réel, permettant une réponse plus rapide aux menaces.</p>
      
      <p>Les entreprises investissent massivement dans des solutions d'IA pour analyser des millions d'événements de sécurité quotidiennement, réduisant ainsi le temps de détection des incidents de plusieurs heures à quelques minutes.</p>

      <h2>2. Zero Trust Architecture</h2>
      <p>Le modèle "Zero Trust" s'impose comme la nouvelle norme en matière de sécurité réseau. Contrairement aux approches traditionnelles, ce modèle part du principe qu'aucun utilisateur ou système ne doit être automatiquement approuvé, même s'il se trouve à l'intérieur du périmètre réseau.</p>

      <p>Cette approche implique une vérification continue de l'identité et des autorisations, avec des contrôles d'accès granulaires basés sur le principe du moindre privilège.</p>

      <h2>3. Sécurité du Cloud et DevSecOps</h2>
      <p>Avec la migration massive vers le cloud, la sécurisation des environnements cloud devient prioritaire. Les pratiques DevSecOps intègrent la sécurité dès les premières étapes du développement, plutôt que de l'ajouter après coup.</p>

      <p>Les outils d'automatisation de la sécurité permettent de scanner le code, les conteneurs et les configurations cloud pour identifier les vulnérabilités avant le déploiement en production.</p>

      <h2>4. Protection des données personnelles</h2>
      <p>Avec le renforcement des réglementations comme le RGPD en Europe et des lois similaires dans le monde, la protection des données personnelles devient une priorité légale et éthique. Les entreprises doivent mettre en place des mesures robustes de chiffrement, de pseudonymisation et de gestion des consentements.</p>

      <h2>5. Sensibilisation et formation continue</h2>
      <p>Le facteur humain reste le maillon faible de la cybersécurité. Les programmes de sensibilisation et de formation continue sont essentiels pour réduire les risques liés au phishing, à l'ingénierie sociale et aux erreurs humaines.</p>

      <h2>Conclusion</h2>
      <p>En 2025, la cybersécurité ne se limite plus à installer des antivirus et des firewalls. C'est une approche holistique qui combine technologie, processus et sensibilisation humaine. Les entreprises qui adoptent ces tendances seront mieux armées pour faire face aux menaces actuelles et futures.</p>
    `,
  },
  {
    id: 2,
    title: "Migration vers le cloud : guide complet",
    excerpt: "Comment réussir votre migration cloud tout en optimisant coûts et performances.",
    image: "/cloud-infrastructure-migration.jpg",
    category: "Infrastructure",
    author: "Sarah Ben Amor",
    date: "10 janvier 2025",
    readTime: "8 min",
    content: `
      <p>La migration vers le cloud est devenue une étape incontournable pour les entreprises qui cherchent à moderniser leur infrastructure IT. Ce guide vous accompagne pas à pas dans cette transition critique.</p>

      <h2>Pourquoi migrer vers le cloud ?</h2>
      <p>Les avantages du cloud computing sont nombreux : réduction des coûts d'infrastructure, scalabilité élastique, haute disponibilité, accès mondial et innovation accélérée. Mais une migration mal planifiée peut entraîner des surcoûts et des interruptions de service.</p>

      <h2>Étape 1 : Évaluation et planification</h2>
      <p>Avant toute migration, il est crucial d'évaluer votre infrastructure actuelle. Identifiez vos applications, leurs dépendances, les volumes de données et les exigences de performance. Cette phase d'analyse vous permettra de choisir la stratégie de migration appropriée.</p>

      <h3>Les différentes stratégies de migration</h3>
      <ul>
        <li><strong>Rehost (Lift and Shift)</strong> : Migration directe sans modifications majeures</li>
        <li><strong>Replatform</strong> : Optimisations mineures pour tirer parti du cloud</li>
        <li><strong>Refactor</strong> : Ré-architecture complète pour maximiser les avantages du cloud</li>
        <li><strong>Repurchase</strong> : Adoption de solutions SaaS</li>
        <li><strong>Retire</strong> : Décommissionnement des applications obsolètes</li>
      </ul>

      <h2>Étape 2 : Choix du fournisseur cloud</h2>
      <p>Les principaux fournisseurs (AWS, Azure, Google Cloud) offrent des services similaires mais avec des particularités. Évaluez-les selon vos besoins spécifiques : localisation des données, certifications de conformité, écosystème d'outils et support technique.</p>

      <h2>Étape 3 : Sécurité et conformité</h2>
      <p>La sécurité doit être intégrée dès le début. Configurez les identités et accès (IAM), activez le chiffrement des données au repos et en transit, mettez en place des sauvegardes automatisées et des plans de reprise après sinistre.</p>

      <h2>Étape 4 : Migration progressive</h2>
      <p>Privilégiez une approche par phases plutôt qu'une migration "big bang". Commencez par des applications non critiques pour valider votre approche, puis progressez vers les systèmes stratégiques.</p>

      <h2>Étape 5 : Optimisation des coûts</h2>
      <p>Le cloud peut devenir coûteux si mal géré. Utilisez les outils de monitoring et d'analyse des coûts, dimensionnez correctement vos ressources, exploitez les instances réservées et spot, et automatisez l'arrêt des ressources inutilisées.</p>

      <h2>Étape 6 : Formation et adoption</h2>
      <p>Formez vos équipes aux nouvelles technologies cloud. La réussite de la migration dépend autant de la technologie que de l'adoption par les utilisateurs et les équipes IT.</p>

      <h2>Conclusion</h2>
      <p>Une migration cloud réussie est un projet stratégique qui nécessite une planification rigoureuse, une exécution méthodique et un suivi continu. Avec la bonne approche, le cloud devient un accélérateur de transformation digitale pour votre entreprise.</p>
    `,
  },
  {
    id: 3,
    title: "VoIP : optimiser votre système de téléphonie",
    excerpt: "Conseils pratiques pour améliorer la qualité et la fiabilité de votre infrastructure VoIP.",
    image: "/voip-telephone-network.jpg",
    category: "VoIP",
    author: "Mohamed Trabelsi",
    date: "5 janvier 2025",
    readTime: "6 min",
    content: `
      <p>La VoIP (Voice over Internet Protocol) a révolutionné les communications d'entreprise, offrant flexibilité et économies. Cependant, pour garantir une qualité d'appel optimale, plusieurs facteurs doivent être pris en compte.</p>

      <h2>Comprendre les enjeux de la qualité VoIP</h2>
      <p>La qualité d'un système VoIP dépend de trois facteurs principaux : la bande passante disponible, la latence du réseau et la perte de paquets. Une mauvaise gestion de ces éléments peut entraîner des coupures, des échos ou des décalages dans la conversation.</p>

      <h2>1. Dimensionnement de la bande passante</h2>
      <p>Chaque appel VoIP nécessite environ 100 kbps de bande passante bidirectionnelle. Calculez vos besoins en fonction du nombre d'appels simultanés et ajoutez une marge de sécurité de 20-30% pour les pics d'utilisation.</p>

      <p>Privilégiez une connexion internet dédiée pour la VoIP ou, à défaut, mettez en place une priorisation du trafic (QoS) pour garantir la qualité des appels même en cas de congestion réseau.</p>

      <h2>2. Configuration de la QoS (Quality of Service)</h2>
      <p>La QoS permet de prioriser le trafic VoIP sur votre réseau. Configurez vos routeurs et switchs pour marquer et prioriser les paquets VoIP (généralement avec DSCP EF ou CS5).</p>

      <p>Cette priorisation garantit que les appels vocaux ne sont pas affectés par d'autres usages de la bande passante comme les téléchargements de fichiers ou la vidéo.</p>

      <h2>3. Gestion de la latence et du jitter</h2>
      <p>La latence (délai de transmission) devrait idéalement rester en dessous de 150ms pour une conversation fluide. Le jitter (variation de la latence) doit être inférieur à 30ms.</p>

      <p>Utilisez des buffers de jitter adaptatifs dans vos téléphones IP et choisissez des codecs audio optimisés comme G.711 pour la qualité ou G.729 pour économiser la bande passante.</p>

      <h2>4. Sécurisation de votre infrastructure VoIP</h2>
      <p>La VoIP est vulnérable aux attaques si elle n'est pas correctement sécurisée. Mettez en place :</p>
      <ul>
        <li>Chiffrement des communications (SRTP, TLS)</li>
        <li>VPN pour les connexions distantes</li>
        <li>Pare-feu SIP pour filtrer le trafic malveillant</li>
        <li>Authentification forte et mots de passe complexes</li>
        <li>Surveillance des tentatives d'intrusion</li>
      </ul>

      <h2>5. Redondance et haute disponibilité</h2>
      <p>Pour les entreprises où la téléphonie est critique, mettez en place des systèmes redondants : serveurs en cluster, connexions internet multiples (avec basculement automatique), et alimentations de secours.</p>

      <h2>6. Monitoring et maintenance</h2>
      <p>Utilisez des outils de monitoring pour surveiller en permanence la qualité des appels, identifier les problèmes avant qu'ils n'impactent les utilisateurs et analyser les tendances d'utilisation.</p>

      <h2>Conclusion</h2>
      <p>Un système VoIP bien optimisé offre une qualité d'appel comparable à la téléphonie traditionnelle, tout en apportant flexibilité et économies. L'investissement dans une infrastructure réseau de qualité et une configuration appropriée est la clé du succès.</p>
    `,
  },
  {
    id: 4,
    title: "React 19 : les nouveautés à connaître",
    excerpt: "Tour d'horizon des nouvelles fonctionnalités et améliorations de React 19.",
    image: "/react-javascript-code-development.jpg",
    category: "Développement",
    author: "Youssef Khelifi",
    date: "28 décembre 2024",
    readTime: "7 min",
    content: `
      <p>React 19 marque une évolution majeure du framework JavaScript le plus populaire. Cette version apporte des améliorations significatives en termes de performance, de simplicité d'utilisation et de nouvelles fonctionnalités attendues par la communauté.</p>

      <h2>React Compiler : optimisation automatique</h2>
      <p>L'ajout le plus révolutionnaire de React 19 est sans doute le compilateur React. Fini les hooks useMemo et useCallback pour optimiser les performances ! Le compilateur analyse votre code et l'optimise automatiquement.</p>

      <p>Cette optimisation intelligente réduit drastiquement les re-rendus inutiles sans que vous ayez besoin de mémoriser manuellement vos composants ou fonctions. Le résultat : des applications plus rapides avec moins de code.</p>

      <h2>Server Components améliorés</h2>
      <p>Les Server Components, introduits dans React 18, sont maintenant stables et encore plus performants. Ils permettent de rendre des composants côté serveur, réduisant la taille du bundle JavaScript envoyé au client.</p>

      <p>Avec React 19, la composition de Server et Client Components devient plus intuitive, avec des messages d'erreur plus clairs et une meilleure gestion des états.</p>

      <h2>Actions et Transitions</h2>
      <p>Les Actions sont une nouvelle primitive qui simplifie la gestion des mutations de données. Plus besoin de gérer manuellement les états de chargement et d'erreur :</p>

      <pre><code>function UpdateProfile() {
  const [error, submitAction, isPending] = useActionState(
    async (formData) => {
      const result = await updateProfile(formData);
      return result;
    }
  );

  return (
    <form action={submitAction}>
      <input name="name" />
      <button disabled={isPending}>
        {isPending ? 'Mise à jour...' : 'Sauvegarder'}
      </button>
    </form>
  );
}</code></pre>

      <h2>useOptimistic : UI optimiste simplifiée</h2>
      <p>Le nouveau hook useOptimistic facilite la création d'interfaces réactives qui mettent à jour l'UI immédiatement, avant même la confirmation du serveur. Parfait pour les applications qui nécessitent une sensation de rapidité.</p>

      <h2>use() : un nouveau hook puissant</h2>
      <p>Le hook use() permet de lire des ressources (promesses, contextes) de manière plus flexible que les hooks traditionnels. Il peut même être utilisé conditionnellement, ce qui était impossible avec les règles des hooks classiques.</p>

      <h2>Amélioration des refs</h2>
      <p>Les refs sont maintenant des fonctions de nettoyage et peuvent être retournées directement depuis les composants fonctionnels, simplifiant la gestion des effets de bord.</p>

      <h2>Support des métadonnées</h2>
      <p>React 19 offre un support natif pour les balises meta, title et link directement dans vos composants, sans bibliothèque externe. Idéal pour le SEO et le partage sur les réseaux sociaux.</p>

      <h2>Meilleure gestion des erreurs</h2>
      <p>Les Error Boundaries ont été améliorées avec de meilleures traces de stack et une intégration plus profonde avec les outils de développement.</p>

      <h2>Conclusion</h2>
      <p>React 19 représente un bond en avant significatif. Le compilateur automatique, les Server Components matures et les nouvelles primitives comme Actions rendent le développement plus rapide et plus agréable. C'est le moment idéal pour planifier votre migration !</p>
    `,
  },
  {
    id: 5,
    title: "ISO 27001 : certification pas à pas",
    excerpt: "Les étapes clés pour obtenir la certification ISO 27001 pour votre organisation.",
    image: "/iso-certification-security-audit.jpg",
    category: "Cybersécurité",
    author: "Karim Mansouri",
    date: "20 décembre 2024",
    readTime: "10 min",
    content: `
      <p>La certification ISO 27001 est devenue la référence mondiale en matière de gestion de la sécurité de l'information. Elle démontre l'engagement d'une organisation à protéger ses données et celles de ses clients. Voici un guide complet pour obtenir cette certification prestigieuse.</p>

      <h2>Qu'est-ce que l'ISO 27001 ?</h2>
      <p>L'ISO 27001 est une norme internationale qui spécifie les exigences pour établir, mettre en œuvre, maintenir et améliorer continuellement un Système de Management de la Sécurité de l'Information (SMSI).</p>

      <p>Cette norme adopte une approche processus et encourage l'amélioration continue de la sécurité. Elle couvre tous les aspects : techniques, organisationnels et humains.</p>

      <h2>Phase 1 : Préparation et engagement</h2>
      <p>La première étape consiste à obtenir l'engagement de la direction. Sans soutien au plus haut niveau, le projet de certification est voué à l'échec.</p>

      <p>Constituez une équipe projet pluridisciplinaire incluant IT, juridique, RH et direction. Nommez un responsable SMSI qui pilote le projet et assure la liaison avec l'organisme de certification.</p>

      <h2>Phase 2 : Définition du périmètre</h2>
      <p>Délimitez clairement le périmètre de certification. Celui-ci peut couvrir toute l'entreprise ou se limiter à certains départements, processus ou sites. Cette décision impacte directement le coût et la complexité du projet.</p>

      <h2>Phase 3 : Analyse des risques</h2>
      <p>L'analyse de risques est au cœur de l'ISO 27001. Identifiez tous vos actifs informationnels (données, systèmes, locaux, personnel), évaluez les menaces et vulnérabilités, et déterminez les impacts potentiels.</p>

      <p>Pour chaque risque identifié, définissez un plan de traitement : accepter, réduire, transférer ou éviter le risque.</p>

      <h2>Phase 4 : Sélection des mesures de sécurité</h2>
      <p>L'annexe A de la norme liste 93 mesures de sécurité réparties en 14 domaines. Pour chaque mesure, déterminez si elle est applicable à votre contexte et justifiez votre choix.</p>

      <p>Les domaines incluent : politique de sécurité, organisation, ressources humaines, gestion des actifs, contrôle d'accès, cryptographie, sécurité physique, sécurité des opérations, sécurité des communications, développement sécurisé, relations avec les fournisseurs, gestion des incidents, continuité d'activité et conformité.</p>

      <h2>Phase 5 : Documentation du SMSI</h2>
      <p>Documentez votre système de management : politique de sécurité, procédures, instructions de travail, et enregistrements. La documentation doit être proportionnée à votre organisation.</p>

      <p>Les documents obligatoires incluent : le périmètre du SMSI, la politique et les objectifs de sécurité, la méthodologie d'évaluation des risques, le rapport d'évaluation des risques, le plan de traitement des risques, et la déclaration d'applicabilité.</p>

      <h2>Phase 6 : Mise en œuvre</h2>
      <p>Déployez les mesures de sécurité sélectionnées. Cette phase peut prendre plusieurs mois selon la maturité initiale de votre organisation.</p>

      <p>Formez l'ensemble du personnel aux nouvelles procédures et sensibilisez-le à la sécurité de l'information. L'adhésion des collaborateurs est cruciale.</p>

      <h2>Phase 7 : Audit interne</h2>
      <p>Avant l'audit de certification, réalisez un audit interne pour vérifier la conformité de votre SMSI. Identifiez et corrigez les non-conformités.</p>

      <h2>Phase 8 : Revue de direction</h2>
      <p>La direction doit examiner le SMSI, vérifier son adéquation et son efficacité, et prendre des décisions d'amélioration.</p>

      <h2>Phase 9 : Audit de certification</h2>
      <p>L'audit se déroule en deux étapes :</p>
      <ul>
        <li><strong>Étape 1</strong> : Revue documentaire pour vérifier que votre documentation répond aux exigences</li>
        <li><strong>Étape 2</strong> : Audit sur site pour vérifier la mise en œuvre effective des processus et mesures</li>
      </ul>

      <p>Si des non-conformités mineures sont identifiées, vous disposez d'un délai pour les corriger. Les non-conformités majeures nécessitent un nouvel audit.</p>

      <h2>Phase 10 : Amélioration continue</h2>
      <p>Une fois certifié, le travail continue ! Vous devez maintenir et améliorer continuellement votre SMSI. Des audits de surveillance ont lieu annuellement, et la certification doit être renouvelée tous les trois ans.</p>

      <h2>Bénéfices de la certification</h2>
      <p>Au-delà de la reconnaissance, l'ISO 27001 apporte des bénéfices tangibles : réduction des incidents de sécurité, conformité réglementaire facilitée, avantage concurrentiel, confiance des clients et partenaires, et culture de sécurité renforcée.</p>

      <h2>Conclusion</h2>
      <p>Obtenir la certification ISO 27001 demande du temps et des ressources, mais c'est un investissement rentable. C'est l'occasion de structurer votre approche de la sécurité et de démontrer votre engagement envers la protection de l'information.</p>
    `,
  },
  {
    id: 6,
    title: "Architecture microservices : bonnes pratiques",
    excerpt: "Comment concevoir et déployer une architecture microservices robuste et scalable.",
    image: "/microservices-architecture-containers.jpg",
    category: "Infrastructure",
    author: "Sarah Ben Amor",
    date: "15 décembre 2024",
    readTime: "9 min",
    content: `
      <p>L'architecture microservices est devenue la norme pour les applications modernes qui nécessitent scalabilité, résilience et agilité. Cependant, cette approche vient avec ses propres défis. Voici un guide des bonnes pratiques pour réussir votre transition.</p>

      <h2>Principes fondamentaux</h2>
      <p>Un microservice est un composant autonome qui :</p>
      <ul>
        <li>Possède sa propre base de données</li>
        <li>Peut être déployé indépendamment</li>
        <li>Communique via des API bien définies</li>
        <li>Est focalisé sur une seule responsabilité métier</li>
      </ul>

      <h2>1. Découpage en microservices</h2>
      <p>Le découpage est l'étape la plus critique. Utilisez le Domain-Driven Design (DDD) pour identifier les bounded contexts de votre domaine métier. Chaque contexte devient un candidat pour un microservice.</p>

      <p>Évitez le découpage trop fin (nano-services) qui complexifie l'architecture, et le découpage trop large qui reproduit un monolithe distribué.</p>

      <h2>2. Communication entre services</h2>
      <p>Privilégiez la communication asynchrone via message brokers (RabbitMQ, Kafka) pour les opérations non urgentes. Utilisez les API REST ou gRPC pour les communications synchrones nécessaires.</p>

      <p>Implémentez des patterns de résilience : circuit breaker, retry avec backoff exponentiel, et timeout appropriés.</p>

      <h2>3. Gestion des données</h2>
      <p>Chaque microservice doit avoir sa propre base de données. C'est fondamental pour l'autonomie et la scalabilité indépendante.</p>

      <p>Pour les requêtes nécessitant des données de plusieurs services, utilisez l'event sourcing ou le CQRS pattern.</p>

      <h2>4. API Gateway</h2>
      <p>Mettez en place une API Gateway pour centraliser l'authentification, le rate limiting, le routage et l'agrégation de requêtes. Cela simplifie l'accès pour les clients et renforce la sécurité.</p>

      <h2>5. Observabilité</h2>
      <p>Dans un système distribué, l'observabilité est cruciale. Implémentez :</p>
      <ul>
        <li>Logging centralisé (ELK, Loki)</li>
        <li>Distributed tracing (Jaeger, Zipkin)</li>
        <li>Métriques et monitoring (Prometheus, Grafana)</li>
        <li>Health checks pour chaque service</li>
      </ul>

      <h2>6. Déploiement et CI/CD</h2>
      <p>Containerisez vos services avec Docker et orchestrez-les avec Kubernetes. Mettez en place des pipelines CI/CD pour automatiser tests et déploiements.</p>

      <p>Utilisez des stratégies de déploiement progressif : blue-green, canary ou rolling updates.</p>

      <h2>7. Sécurité</h2>
      <p>Sécurisez les communications inter-services avec mTLS. Utilisez des tokens JWT pour l'authentification. Implémentez un service mesh (Istio, Linkerd) pour gérer automatiquement la sécurité réseau.</p>

      <h2>Conclusion</h2>
      <p>Les microservices ne sont pas une solution miracle. Ils apportent de la complexité opérationnelle en échange de flexibilité et scalabilité. Assurez-vous que votre organisation est prête avant de vous lancer.</p>
    `,
  },
]

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const article = articles.find((a) => a.id === Number.parseInt(id))

  if (!article) {
    notFound()
  }

  const relatedArticles = articles.filter((a) => a.category === article.category && a.id !== article.id).slice(0, 3)

  return (
    <>
      <Navbar />
      <FloatingParticles />

      <main className="min-h-screen pt-20">
        {/* Article Hero */}
        <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${article.image})` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40" />
          </div>

          <div className="container relative z-10 flex h-full flex-col justify-end pb-12">
            <Link href="/blog">
              <Button variant="ghost" className="mb-6 w-fit gap-2 text-cyan-400 hover:text-cyan-300">
                <ArrowLeft className="h-4 w-4" />
                Retour aux articles
              </Button>
            </Link>

            <Badge className="mb-4 w-fit bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30">{article.category}</Badge>

            <h1 className="mb-6 max-w-4xl text-balance font-bold text-4xl text-white md:text-5xl lg:text-6xl">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                {article.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {article.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {article.readTime} de lecture
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="container py-16">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 flex gap-4">
              <Button
                variant="outline"
                className="gap-2 border-cyan-500/30 text-cyan-400 hover:border-cyan-500 hover:bg-cyan-500/10 bg-transparent"
              >
                <Share2 className="h-4 w-4" />
                Partager
              </Button>
              <Button
                variant="outline"
                className="gap-2 border-cyan-500/30 text-cyan-400 hover:border-cyan-500 hover:bg-cyan-500/10 bg-transparent"
              >
                <Bookmark className="h-4 w-4" />
                Sauvegarder
              </Button>
            </div>

            {/* Article Body */}
            <article
              className="prose prose-invert prose-cyan max-w-none prose-headings:font-bold prose-headings:text-white prose-h2:mb-4 prose-h2:mt-12 prose-h2:text-3xl prose-h3:mb-3 prose-h3:mt-8 prose-h3:text-2xl prose-p:leading-relaxed prose-p:text-slate-300 prose-a:text-cyan-400 hover:prose-a:text-cyan-300 prose-strong:text-white prose-ul:text-slate-300 prose-li:text-slate-300"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Author Bio */}
            <div className="mt-16 rounded-xl border border-cyan-500/30 bg-slate-900/50 p-8 backdrop-blur-sm">
              <div className="flex items-start gap-6">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 font-bold text-2xl text-white">
                  {article.author.charAt(0)}
                </div>
                <div>
                  <h3 className="mb-2 font-bold text-white text-xl">{article.author}</h3>
                  <p className="leading-relaxed text-slate-300">
                    Expert en {article.category.toLowerCase()} chez Diginov Engineering. Passionné par les nouvelles
                    technologies et l'innovation.
                  </p>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="mt-16">
                <h2 className="mb-8 font-bold text-3xl text-white">Articles similaires</h2>
                <div className="grid gap-8 md:grid-cols-3">
                  {relatedArticles.map((related) => (
                    <Link key={related.id} href={`/blog/${related.id}`}>
                      <Card className="group h-full overflow-hidden border-cyan-500/30 bg-slate-900/50 backdrop-blur-sm transition-all hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20">
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={related.image || "/placeholder.svg?height=192&width=384"}
                            alt={related.title}
                            className="h-full w-full object-cover transition-transform group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                          <Badge className="absolute top-4 left-4 bg-cyan-500/20 text-cyan-400">
                            {related.category}
                          </Badge>
                        </div>
                        <div className="p-6">
                          <h3 className="mb-3 font-bold text-white text-xl group-hover:text-cyan-400">
                            {related.title}
                          </h3>
                          <p className="mb-4 text-slate-400 text-sm">{related.excerpt}</p>
                          <div className="flex items-center gap-4 text-slate-500 text-xs">
                            <span>{related.date}</span>
                            <span>•</span>
                            <span>{related.readTime}</span>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <ScrollToTop />
    </>
  )
}
