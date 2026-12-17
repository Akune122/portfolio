export type Lang = 'fr' | 'en';

export interface PortfolioProject {
  index: string;
  title: string;
  subtitle: string;
  context: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  metrics?: string[];
  highlights: string[];
  screenshots: { label: string; caption: string }[];
}

export interface TranslationContent {
  hero: {
    role: string;
    scroll: string;
    canvasHint: string;
    categories: { id: string; label: string; href: string; speed: number }[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    hintTop: string;
    hintBottom: string;
    detailsCta: string;
    modal: {
      closeAria: string;
      architectureTitle: string;
      screenshotsTitle: string;
      githubCta: string;
    };
    items: PortfolioProject[];
  };
  formation: {
    eyebrow: string;
    heading: string;
    summary: string;
    items: {
      id: string;
      step: string;
      period: string;
      title: string;
      school: string;
      detail: string;
      status: string;
      isUpcoming?: boolean;
    }[];
  };
  experiences: {
    eyebrow: string;
    heading: string;
    missionsLabel: string;
    items: {
      id: string;
      period: string;
      type: string;
      role: string;
      company: string;
      rythme: string;
      stats: { label: string; value: string }[];
      missions: string[];
    }[];
  };
  skills: {
    eyebrow: string;
    heading: string;
    filters: { id: 'all' | 'systems' | 'network' | 'security'; label: string }[];
    items: { name: string; category: 'systems' | 'network' | 'security' }[];
    certificationsTitle: string;
    certifications: { title: string; issuer: string }[];
    languagesTitle: string;
    languages: { name: string; level: string; widthClass: string; accent?: boolean }[];
    interestsTitle: string;
    interests: string[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    copied: string;
    top: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationContent> = {
  fr: {
    hero: {
      role: 'Administrateur Système et Réseaux',
      scroll: 'SCROLL',
      canvasHint: 'Survoler · Cliquer',
      categories: [
        { id: '01', label: 'Projets', href: '#projets-split', speed: 1.0 },
        { id: '02', label: 'Formation', href: '#formation-split', speed: 1.4 },
        { id: '03', label: 'Expériences', href: '#experiences-split', speed: 1.8 },
        { id: '04', label: 'Compétences', href: '#competences-split', speed: 2.1 },
        { id: '05', label: 'Contact', href: '#contact-split', speed: 0.7 },
      ],
    },
    projects: {
      eyebrow: '01 — Projets & Réalisations',
      heading: 'Réalisations techniques',
      hintTop: 'Cliquer pour détailler',
      hintBottom:
        '01 / 04 → Scrollez pour parcourir · Cliquez sur une carte pour voir l’architecture & les captures',
      detailsCta: 'Détails →',
      modal: {
        closeAria: 'Fermer',
        architectureTitle: 'Architecture & Réalisations clés',
        screenshotsTitle: 'Captures & Schémas',
        githubCta: 'Voir sur GitHub',
      },
      items: [
        {
          index: '01',
          title: 'Déploiement & Administration SIEM / XDR Wazuh',
          subtitle: 'Projet AIS · Ensemble Scolaire Jean XXIII',
          context: 'Infrastructure & Cybersécurité · +1 an en production',
          description:
            'Audit de vulnérabilités d’un réseau scolaire de +2 300 élèves, déploiement On-Premise d’une plateforme SIEM/XDR Wazuh conteneurisée sous Docker, puis administration quotidienne pendant plus d’un an (traitement des alertes, remédiation et suivi continu).',
          tags: [
            'Wazuh SIEM/XDR',
            'Docker Compose',
            'Hyper-V · 10G SFP+',
            'WatchGuard',
            'Python · Postfix',
          ],
          metrics: [
            '+1 an d’administration',
            '-95 % sur 2 614 CVE',
            '100 % agents actifs',
            'Lien dédié 10 Gbps',
          ],
          highlights: [
            'Audit actif complet (Nmap) sur les segments pédagogique et administratif pour cartographier la surface d’attaque.',
            'Déploiement d’une VM Ubuntu dédiée sous Hyper-V raccordée via une interface physique 10 Gbps SFP+ isolée sur un VLAN dédié.',
            'Stack Docker durcie (Wazuh Manager, Indexer OpenSearch, Dashboard, relais SMTP Postfix) avec chiffrement TLS et hashage BCrypt.',
            'Filtrage périmétrique sur pare-feu WatchGuard (IPS actif) et script Python d’alertes HTML pour les événements critiques.',
            'Administration continue pendant +1 an : analyse et résolution d’alertes, suivi des CVE et campagne Patch Management (-95 % de failles).',
          ],
          screenshots: [
            {
              label: 'Topologie & Flux Wazuh',
              caption:
                'Architecture réseau isolée (Pare-feu WatchGuard, VLAN dédié, Hyper-V 10G SFP+).',
            },
            {
              label: 'Dashboard & Alertes',
              caption:
                'Visualisation Donut, Timeline des alertes et e-mails HTML Python.',
            },
          ],
        },
        {
          index: '02',
          title: 'OmniTool',
          subtitle: 'Boîte à outils de reconnaissance réseau & audit d’infrastructure',
          context: 'Projet Personnel · Go / React / Wails',
          githubUrl: 'https://github.com/Akune122/OmniTool',
          description:
            'Application desktop haute performance combinant un moteur de scan multi-threadé en Go (goroutines) et une interface moderne React/TypeScript via Wails v2 pour cartographier rapidement un sous-réseau.',
          tags: ['Go', 'React', 'TypeScript', 'Wails v2'],
          metrics: ['Multi-threadé Go', 'Streaming temps réel', 'Exports CSV & HTML'],
          highlights: [
            'Découverte d’hôtes CIDR concurrente contrôlée par sémaphores avec streaming des résultats en temps réel.',
            'Estimation de l’OS (Windows, Linux, Android, Appliances) et identification constructeur via adresses MAC.',
            'Profils de scan configurables (Stealth, Normal, Aggressive) et historique complet des audits locaux.',
            'Génération de rapports d’audit prêts pour l’export CSV / HTML / PDF.',
          ],
          screenshots: [
            {
              label: 'Interface Scan OmniTool',
              caption:
                'Découverte d’hôtes en temps réel et identification vendeur MAC.',
            },
            {
              label: 'Rapport d’audit HTML',
              caption: 'Export structuré des résultats et historique des scans.',
            },
          ],
        },
        {
          index: '03',
          title: 'KVault Desktop',
          subtitle: 'Hub personnel sécurisé Windows (.exe)',
          context: 'Projet Personnel · Electron / Infomaniak / Bitwarden',
          githubUrl: 'https://github.com/Akune122/kvault-desktop',
          description:
            'Application Windows réunissant un explorateur & éditeur cloud Infomaniak kDrive, un coffre Bitwarden / Vaultwarden avec déchiffrement 100 % local (Quick-Vault Ctrl+Maj+K) et un module de budget partagé synchronisé.',
          tags: [
            'Electron 33',
            'Infomaniak kDrive API',
            'Bitwarden / Vaultwarden',
            'Windows .exe',
          ],
          metrics: [
            'v0.6.0 Portable .exe',
            'Zero-Knowledge local',
            'Quick-Vault Ctrl+Maj+K',
          ],
          highlights: [
            'Explorateur kDrive complet (API REST + WebDAV) : multi-sélection, galerie streaming, éditeur Markdown cloud direct.',
            'Coffre Bitwarden / Vaultwarden déchiffré localement avec purge automatique du presse-papier après 20s.',
            'Palette Spotlight globale (Ctrl+Maj+K) accessible depuis n’importe quelle application Windows.',
            'Module Budget & Dépenses Couple synchronisé sur kDrive avec calcul automatique et exports CSV/PDF.',
          ],
          screenshots: [
            {
              label: 'Explorateur kDrive & Éditeur',
              caption: 'Navigation cloud, miniatures et édition directe Markdown.',
            },
            {
              label: 'Quick-Vault & Coffre',
              caption: 'Palette rapide Ctrl+Maj+K et gestion des identifiants.',
            },
          ],
        },
        {
          index: '04',
          title: 'Projet Infrastructure #04',
          subtitle: 'Emplacement réservé · En cours de rédaction',
          context: 'Réseau / Automatisation · 2026',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cet emplacement est prêt pour accueillir un quatrième projet personnel ou professionnel.',
          tags: ['Prochainement', 'Infrastructure', 'Automatisation'],
          metrics: ['En cours'],
          highlights: [
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          ],
          screenshots: [
            { label: 'Aperçu #01', caption: 'Capture à ajouter prochainement.' },
            {
              label: 'Aperçu #02',
              caption: 'Schéma technique à ajouter prochainement.',
            },
          ],
        },
      ],
    },
    formation: {
      eyebrow: '02 — Formation',
      heading: 'Parcours académique',
      summary: 'BAC → TITRE AIS (BAC+3) → PRÉPARATION MSC (BAC+5)',
      items: [
        {
          id: 'bac',
          step: 'BAC',
          period: '2022 — 2023',
          title: 'Baccalauréat Général',
          school: 'Ensemble Scolaire Jean XXIII',
          detail:
            'Spécialités Mathématiques & Numérique et Sciences Informatiques (NSI).',
          status: 'Obtenu',
        },
        {
          id: 'ais',
          step: 'BAC+3',
          period: '2023 — 2026',
          title: 'Administrateur d’Infrastructures Sécurisées (AIS)',
          school: 'Éstiam · Titre RNCP Niveau 6 (Ministère du Travail)',
          detail:
            'Cyber Security, Cloud, Systems & Networks : AWS, Azure, IPv6, haute disponibilité, virtualisation, QoS, sécurité réseaux & systèmes (CCNA 1–3).',
          status: 'Obtenu',
        },
        {
          id: 'msc',
          step: 'BAC+5',
          period: '2026 — 2028',
          title: 'MSc Cybersecurity, Cloud, Systems & Networks',
          school: 'Éstiam · Cursus Métier e-Industries',
          detail:
            'En préparation : sécurité avancée des réseaux & systèmes, architectures cloud hybrides, haute disponibilité & systèmes embarqués.',
          status: 'En préparation',
          isUpcoming: true,
        },
      ],
    },
    experiences: {
      eyebrow: '03 — Expériences',
      heading: 'Expérience professionnelle',
      missionsLabel: 'Missions réalisées',
      items: [
        {
          id: 'alternance',
          period: '07/2025 — 09/2028',
          type: 'Alternance',
          role: 'Administrateur système et réseau',
          company: 'Ensemble Scolaire Jean XXIII · Montigny-lès-Metz',
          rythme: '3.5 jours / semaine',
          stats: [
            { label: 'Parc géré', value: '+2 300 élèves · 2 sites' },
            { label: 'Flotte mobile', value: '900+ iPads · 500 PC' },
            { label: 'Réseau sans fil', value: '100+ bornes UniFi' },
          ],
          missions: [
            'Migration de serveurs Windows, gestion avancée des stratégies de groupe (GPO), optimisation des profils utilisateurs et création de scripts d’automatisation.',
            'Gestion des baies réseaux, configuration avancée des switchs Alcatel-Lucent / Cisco (routage, VLANs) et administration de l’infrastructure Wi-Fi (bornes UniFi).',
            'Déploiement d’une plateforme SIEM/XDR Wazuh On-Premise & sécurisation Endpoint (EDR) pour protéger l’ensemble du parc.',
            'Assistance technique et résolution d’incidents (Niveau 1 & 2) auprès du personnel et des élèves.',
          ],
        },
        {
          id: 'stage',
          period: '06/2024 — 09/2024',
          type: 'Stage',
          role: 'Administrateur système et réseau',
          company: 'Ensemble Scolaire Jean XXIII · Montigny-lès-Metz',
          rythme: '4 mois · Temps plein',
          stats: [
            { label: 'Périmètre', value: 'Infrastructure scolaire' },
            { label: 'Période', value: 'Travaux estivaux' },
            { label: 'Équipements', value: 'Flotte Apple iPad & PC' },
          ],
          missions: [
            'Maintenance préventive et corrective du parc informatique de l’établissement.',
            'Assistance sur les travaux de maintenance estivale sur l’infrastructure réseau et systèmes.',
            'Manutention, préparation et déploiement d’équipements de type Apple iPad.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: '04 — Compétences & Certifications',
      heading: 'Arsenal technique',
      filters: [
        { id: 'all', label: 'Tout' },
        { id: 'systems', label: 'Systèmes & Cloud' },
        { id: 'network', label: 'Réseaux' },
        { id: 'security', label: 'Cybersécurité & SOC' },
      ],
      items: [
        { name: 'Windows Server & Linux', category: 'systems' },
        { name: 'Active Directory / LDAP / GPO', category: 'systems' },
        { name: 'Microsoft Azure & AWS', category: 'systems' },
        { name: 'Microsoft 365', category: 'systems' },
        { name: 'VMware & Hyper-V', category: 'systems' },
        { name: 'Switchs Cisco & Alcatel-Lucent', category: 'network' },
        { name: 'Routage, Switching & VLANs (CCNA / CCNP)', category: 'network' },
        { name: 'Téléphonie sur IP (ToIP / VoIP)', category: 'network' },
        { name: 'Wi-Fi UniFi & Gestion bande passante', category: 'network' },
        { name: 'Pare-feu, VPN & IPv6', category: 'network' },
        { name: 'Pentesting & Tests de vulnérabilités', category: 'security' },
        { name: 'Architecture Zero Trust & EDR', category: 'security' },
        { name: 'Surveillance SOC, ELK & Wireshark', category: 'security' },
        { name: 'Audits techniques & Politiques de sécurité', category: 'security' },
      ],
      certificationsTitle: 'Certifications & Titres',
      certifications: [
        { title: 'CCNP Enterprise: Core Networking (ENCOR)', issuer: 'Cisco · Déc. 2026' },
        {
          title: 'Administrateur d’infrastructures sécurisées (AIS)',
          issuer: 'Ministère du Travail · Sept. 2026',
        },
        { title: 'CCNA 1, 2 & 3 (ENSA · SRWE)', issuer: 'Cisco · 2025' },
        { title: 'SOC 1, SOC 2 & Cyber Defense', issuer: 'TryHackMe · 2024' },
      ],
      languagesTitle: 'Langues',
      languages: [
        { name: 'Français', level: 'Natif', widthClass: 'w-full' },
        {
          name: 'Anglais (Double diplôme américain)',
          level: 'Bilingue C2',
          widthClass: 'w-[96%]',
          accent: true,
        },
      ],
      interestsTitle: 'Intérêts',
      interests: [
        'Plongée sous-marine (N1)',
        'Formule 1',
        'TryHackMe',
        'Jeux vidéo & E-Sport',
      ],
    },
    contact: {
      eyebrow: '05 — Contact',
      heading: 'Travaillons ensemble.',
      subtitle:
        'Montigny-lès-Metz · Permis B · Disponible pour échanger sur le réseau, les systèmes et la cybersécurité.',
      copied: 'Email copié !',
      top: 'Haut',
    },
  },
  en: {
    hero: {
      role: 'Systems & Network Administrator',
      scroll: 'SCROLL',
      canvasHint: 'Hover · Click',
      categories: [
        { id: '01', label: 'Projects', href: '#projets-split', speed: 1.0 },
        { id: '02', label: 'Education', href: '#formation-split', speed: 1.4 },
        { id: '03', label: 'Experience', href: '#experiences-split', speed: 1.8 },
        { id: '04', label: 'Skills', href: '#competences-split', speed: 2.1 },
        { id: '05', label: 'Contact', href: '#contact-split', speed: 0.7 },
      ],
    },
    projects: {
      eyebrow: '01 — Projects & Highlights',
      heading: 'Technical Work',
      hintTop: 'Click for details',
      hintBottom:
        '01 / 04 → Scroll to explore · Click any card to view architecture & screenshots',
      detailsCta: 'Details →',
      modal: {
        closeAria: 'Close',
        architectureTitle: 'Architecture & Key Deliverables',
        screenshotsTitle: 'Screenshots & Diagrams',
        githubCta: 'View on GitHub',
      },
      items: [
        {
          index: '01',
          title: 'Wazuh SIEM / XDR Deployment & Infrastructure Hardening',
          subtitle: 'AIS Capstone Project · Ensemble Scolaire Jean XXIII',
          context: 'Infrastructure & Cybersecurity · 1+ year in production',
          description:
            'Comprehensive vulnerability audit of a 2,300+ student campus network, on-premise deployment of a containerized Wazuh SIEM/XDR platform on Docker, followed by over a year of daily production administration (alert triage, remediation, and ongoing hardening).',
          tags: [
            'Wazuh SIEM/XDR',
            'Docker Compose',
            'Hyper-V · 10G SFP+',
            'WatchGuard',
            'Python · Postfix',
          ],
          metrics: [
            '1+ year in production',
            '-95% of 2,614 CVEs',
            '100% active agents',
            'Dedicated 10 Gbps link',
          ],
          highlights: [
            'Full active security audit (Nmap) across academic and administrative network segments to map the attack surface.',
            'Deployed a dedicated Ubuntu Server VM on Hyper-V connected via a physical 10 Gbps SFP+ interface isolated on a dedicated VLAN.',
            'Hardened Docker stack (Wazuh Manager, OpenSearch Indexer, Dashboard, Postfix SMTP relay) with TLS encryption and BCrypt hashing.',
            'Perimeter packet filtering on WatchGuard firewall (IPS enabled) and custom Python script for critical HTML alert emails.',
            'Continuous administration for over 1 year: alert analysis and incident resolution, CVE tracking, and patch management campaign (-95% vulnerabilities).',
          ],
          screenshots: [
            {
              label: 'Wazuh Topology & Flows',
              caption:
                'Isolated network architecture (WatchGuard firewall, dedicated VLAN, Hyper-V 10G SFP+).',
            },
            {
              label: 'Dashboard & Alerting',
              caption:
                'Severity donut chart, alert timeline, and custom Python HTML alert emails.',
            },
          ],
        },
        {
          index: '02',
          title: 'OmniTool',
          subtitle: 'Network Reconnaissance & Infrastructure Auditing Toolkit',
          context: 'Personal Project · Go / React / Wails',
          githubUrl: 'https://github.com/Akune122/OmniTool',
          description:
            'High-performance desktop application combining a multi-threaded Go scanning engine (goroutines) with a modern React/TypeScript UI via Wails v2 for rapid local subnet mapping.',
          tags: ['Go', 'React', 'TypeScript', 'Wails v2'],
          metrics: ['Multi-threaded Go', 'Real-time streaming', 'CSV & HTML exports'],
          highlights: [
            'Concurrent CIDR host discovery controlled by semaphores with live results streaming to the UI.',
            'Lightweight OS estimation (Windows, Linux, Android, Appliances) and MAC address hardware vendor identification.',
            'Configurable scan profiles (Stealth, Normal, Aggressive) with full local audit history.',
            'Audit-ready report generation supporting CSV, HTML, and printable PDF workflows.',
          ],
          screenshots: [
            {
              label: 'OmniTool Scan Interface',
              caption: 'Real-time host discovery and MAC vendor identification.',
            },
            {
              label: 'HTML Audit Report',
              caption: 'Structured scan exports and historical audit tracking.',
            },
          ],
        },
        {
          index: '03',
          title: 'KVault Desktop',
          subtitle: 'Secure Personal Windows Hub (.exe)',
          context: 'Personal Project · Electron / Infomaniak / Bitwarden',
          githubUrl: 'https://github.com/Akune122/kvault-desktop',
          description:
            'Windows desktop hub uniting an Infomaniak kDrive cloud explorer & editor, a zero-knowledge Bitwarden / Vaultwarden password vault (Quick-Vault Ctrl+Shift+K), and a cloud-synced shared budget manager.',
          tags: [
            'Electron 33',
            'Infomaniak kDrive API',
            'Bitwarden / Vaultwarden',
            'Windows .exe',
          ],
          metrics: [
            'v0.6.0 Portable .exe',
            'Local Zero-Knowledge',
            'Quick-Vault Ctrl+Shift+K',
          ],
          highlights: [
            'Power-user kDrive explorer (REST API + WebDAV): batch actions, streaming media gallery, and direct cloud Markdown editor.',
            '100% local Bitwarden / Vaultwarden decryption with automatic 20-second clipboard purge.',
            'Global Spotlight Quick-Vault (Ctrl+Shift+K) accessible from any Windows application.',
            'Cloud-synced Couple Budget module on kDrive with automatic split calculations and CSV/PDF exports.',
          ],
          screenshots: [
            {
              label: 'kDrive Explorer & Editor',
              caption: 'Cloud browsing, thumbnails, and direct Markdown editing.',
            },
            {
              label: 'Quick-Vault & Password Manager',
              caption: 'Global Ctrl+Shift+K palette and secure credential access.',
            },
          ],
        },
        {
          index: '04',
          title: 'Infrastructure Project #04',
          subtitle: 'Reserved slot · Coming soon',
          context: 'Networking / Automation · 2026',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. This slot is reserved for an upcoming personal or professional project.',
          tags: ['Coming Soon', 'Infrastructure', 'Automation'],
          metrics: ['In progress'],
          highlights: [
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          ],
          screenshots: [
            { label: 'Preview #01', caption: 'Screenshot coming soon.' },
            { label: 'Preview #02', caption: 'Technical diagram coming soon.' },
          ],
        },
      ],
    },
    formation: {
      eyebrow: '02 — Education',
      heading: 'Academic Background',
      summary: 'HIGH SCHOOL → AIS BACHELOR (BAC+3) → MSC IN PROGRESS (BAC+5)',
      items: [
        {
          id: 'bac',
          step: 'HIGH SCHOOL',
          period: '2022 — 2023',
          title: 'French General Baccalaureate',
          school: 'Ensemble Scolaire Jean XXIII',
          detail: 'Majors in Mathematics & Computer Science (NSI).',
          status: 'Completed',
        },
        {
          id: 'ais',
          step: 'BAC+3 · BACHELOR',
          period: '2023 — 2026',
          title: 'Secure Infrastructure Administrator (AIS)',
          school: 'Éstiam · French National Degree Level 6 (RNCP)',
          detail:
            'Cyber Security, Cloud, Systems & Networks: AWS, Azure, IPv6, high availability, virtualization, QoS, network & systems security (CCNA 1–3).',
          status: 'Completed',
        },
        {
          id: 'msc',
          step: 'BAC+5 · MSC',
          period: '2026 — 2028',
          title: 'MSc Cybersecurity, Cloud, Systems & Networks',
          school: 'Éstiam · e-Industries Track',
          detail:
            'In progress: advanced network & systems security, hybrid cloud architectures, high availability, and embedded/industrial IoT systems.',
          status: 'In progress',
          isUpcoming: true,
        },
      ],
    },
    experiences: {
      eyebrow: '03 — Experience',
      heading: 'Work Experience',
      missionsLabel: 'Key Responsibilities',
      items: [
        {
          id: 'alternance',
          period: '07/2025 — 09/2028',
          type: 'Work-Study',
          role: 'Systems & Network Administrator',
          company: 'Ensemble Scolaire Jean XXIII · Montigny-lès-Metz, France',
          rythme: '3.5 days / week',
          stats: [
            { label: 'Campus Scale', value: '2,300+ students · 2 sites' },
            { label: 'Mobile Fleet', value: '900+ iPads · 500 laptops' },
            { label: 'Wireless', value: '100+ UniFi APs' },
          ],
          missions: [
            'Windows Server migrations, advanced Group Policy (GPO) management, user profile optimization, and automation scripting.',
            'Network rack management, advanced Alcatel-Lucent / Cisco switch configuration (routing, VLANs), and UniFi Wi-Fi infrastructure administration.',
            'On-premise Wazuh SIEM/XDR deployment and Endpoint Detection & Response (EDR) administration across the IT fleet.',
            'Level 1 & 2 technical support and incident resolution for faculty, staff, and students.',
          ],
        },
        {
          id: 'stage',
          period: '06/2024 — 09/2024',
          type: 'Internship',
          role: 'Systems & Network Administrator',
          company: 'Ensemble Scolaire Jean XXIII · Montigny-lès-Metz, France',
          rythme: '4 months · Full-time',
          stats: [
            { label: 'Scope', value: 'Campus IT infrastructure' },
            { label: 'Schedule', value: 'Summer maintenance' },
            { label: 'Hardware', value: 'Apple iPad & PC fleet' },
          ],
          missions: [
            'Preventive and corrective maintenance of the school’s IT equipment.',
            'Assisted with summer infrastructure maintenance operations across network and systems.',
            'Prepared, configured, and deployed Apple iPad hardware fleets.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: '04 — Skills & Certifications',
      heading: 'Technical Stack',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'systems', label: 'Systems & Cloud' },
        { id: 'network', label: 'Networking' },
        { id: 'security', label: 'Cybersecurity & SOC' },
      ],
      items: [
        { name: 'Windows Server & Linux', category: 'systems' },
        { name: 'Active Directory / LDAP / GPO', category: 'systems' },
        { name: 'Microsoft Azure & AWS', category: 'systems' },
        { name: 'Microsoft 365', category: 'systems' },
        { name: 'VMware & Hyper-V', category: 'systems' },
        { name: 'Cisco & Alcatel-Lucent Switches', category: 'network' },
        { name: 'Routing, Switching & VLANs (CCNA / CCNP)', category: 'network' },
        { name: 'VoIP / IP Telephony (ToIP)', category: 'network' },
        { name: 'UniFi Wi-Fi & Bandwidth Management', category: 'network' },
        { name: 'Firewalls, VPN & IPv6', category: 'network' },
        { name: 'Pentesting & Vulnerability Assessments', category: 'security' },
        { name: 'Zero Trust Architecture & EDR', category: 'security' },
        { name: 'SOC Monitoring, ELK & Wireshark', category: 'security' },
        { name: 'Technical Audits & Security Policies', category: 'security' },
      ],
      certificationsTitle: 'Certifications & Credentials',
      certifications: [
        { title: 'CCNP Enterprise: Core Networking (ENCOR)', issuer: 'Cisco · Dec. 2026' },
        {
          title: 'Secure Infrastructure Administrator (AIS)',
          issuer: 'French Ministry of Labor · Sept. 2026',
        },
        { title: 'CCNA 1, 2 & 3 (ENSA · SRWE)', issuer: 'Cisco · 2025' },
        { title: 'SOC 1, SOC 2 & Cyber Defense', issuer: 'TryHackMe · 2024' },
      ],
      languagesTitle: 'Languages',
      languages: [
        { name: 'French', level: 'Native', widthClass: 'w-full' },
        {
          name: 'English (US Dual High School Diploma)',
          level: 'Bilingual C2',
          widthClass: 'w-[96%]',
          accent: true,
        },
      ],
      interestsTitle: 'Interests',
      interests: [
        'Scuba Diving (Level 1)',
        'Formula 1',
        'TryHackMe Labs',
        'Video Games & Esports',
      ],
    },
    contact: {
      eyebrow: '05 — Contact',
      heading: 'Let’s work together.',
      subtitle:
        'Based in Montigny-lès-Metz, France · Driver’s License · Open to discussing networking, systems, and cybersecurity.',
      copied: 'Email copied!',
      top: 'Top',
    },
  },
};
