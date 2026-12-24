export const contact = {
  phone: "07 49 43 88 55",
  phoneHref: "tel:+33749438855",
  instagram: "https://www.instagram.com/meca___beauty/",
  instagramHandle: "@meca___beauty",
  home: "Anaïs vous reçoit chez elle, uniquement sur rendez-vous.",
  homeDetail:
    "L'adresse exacte vous est communiquée à la confirmation du rendez-vous. L'adresse indiquée en ligne est celle du parking : merci de ne pas vous présenter sans rendez-vous.",
};

export const services = [
  {
    slug: "beaute-des-ongles",
    name: "Beauté des ongles",
    short: "Gel, Gel X, semi-permanent et nail art : des ongles élégants, solides et faits pour durer.",
    price: "À partir de 40 €",
    priceNote: "pour une pose complète",
    cover: "/images/gel2.jpg",
    hero: "/images/gel1.jpg",
    side: "/images/ongles-lime.jpg",
    seo: {
      title: "Prothésiste ongulaire : gel, Gel X, semi-permanent | Meca Beauty",
      description:
        "Pose en gel, capsules américaines Gel X, chablon, semi-permanent et nail art personnalisé chez Meca Beauty by Anaïs. Des ongles élégants et durables, à partir de 40 €.",
    },
    tagline: "L'art de l'ongle sur mesure",
    intro: [
      "Une prothésiste ongulaire sublime les mains et les pieds par la pose, le renforcement et la décoration des ongles, tout en prenant soin de l'ongle naturel.",
      "Chez Meca Beauty, chaque pose est réalisée avec précision, passion et créativité. On choisit ensemble la technique, la forme et la couleur qui vous ressemblent, pour un résultat élégant, solide et durable.",
    ],
    offers: [
      {
        name: "Pose en gel",
        text: "Allonge, renforce et structure vos ongles pour un résultat impeccable et une longue tenue.",
      },
      {
        name: "Capsules américaines / Gel X",
        text: "La tendance du moment : des capsules préformées pour une pose rapide et un rendu fin, léger et ultra brillant.",
      },
      {
        name: "Extension au chablon / poppit",
        text: "Un ongle modelé sur mesure, sans capsule, pour un rendu naturel.",
      },
      {
        name: "Pose avec demi-capsules",
        text: "Une extension rapide, régulière et résistante.",
      },
      {
        name: "Vernis semi-permanent",
        text: "Une manucure soignée et brillante pendant 2 à 3 semaines, sans abîmer l'ongle naturel. Aussi pour les pieds.",
      },
      {
        name: "Nail art personnalisé",
        text: "French, baby boomer, dégradés, strass, dessins : on crée le décor qui vous ressemble.",
      },
    ],
    steps: [
      { title: "On échange", text: "Vos envies, votre style, l'état de vos ongles : on choisit la technique et la forme adaptées." },
      { title: "On prépare", text: "Soin des cuticules et préparation de l'ongle naturel, l'étape clé d'une bonne tenue." },
      { title: "On sublime", text: "Pose, couleur et décoration, réalisées avec précision et dans le détail." },
      { title: "On prolonge", text: "Conseils d'entretien et prochain rendez-vous de remplissage pour garder des ongles parfaits." },
    ],
    gallery: [
      { title: "Ongles en gel", images: ["/images/gel1.jpg", "/images/gel2.jpg", "/images/gel3.jpg", "/images/gel4.jpg"] },
      { title: "Gel X / pose américaine", images: ["/images/gelx1.jpg", "/images/gelx2.jpg", "/images/gelx3.jpg", "/images/gelx4.jpg"] },
      { title: "Semi-permanent", images: ["/images/semi1.jpg", "/images/semi2.jpg", "/images/semi3.jpg", "/images/semi4.jpg"] },
      { title: "Beauté des pieds", images: ["/images/pieds1.jpg", "/images/pieds2.jpg", "/images/pieds3.jpg", "/images/pieds4.jpg"] },
    ],
    faq: [
      {
        q: "Quelle technique choisir ?",
        a: "Le semi-permanent convient si vous aimez vos ongles courts et voulez simplement de la couleur qui tient. Le gel ou le Gel X permettent de rallonger et de renforcer. On en parle ensemble au début du rendez-vous.",
      },
      {
        q: "Combien de temps tient une pose ?",
        a: "Le semi-permanent tient 2 à 3 semaines. Pour le gel et le Gel X, un remplissage est conseillé toutes les 3 à 4 semaines, selon la pousse de vos ongles.",
      },
      {
        q: "Est-ce que ça abîme l'ongle naturel ?",
        a: "Non, quand la préparation et la dépose sont faites dans les règles. C'est pour ça que la dépose se fait pendant un rendez-vous, jamais en arrachant la matière.",
      },
      {
        q: "Je peux venir avec une inspiration ?",
        a: "Avec plaisir ! Envoyez une photo sur Instagram avant le rendez-vous, on adapte le modèle à vos ongles.",
      },
    ],
  },
  {
    slug: "rehaussement-de-sourcils",
    name: "Embellissement du regard",
    short: "Brow lift, restructuration et teinture : des sourcils disciplinés, fournis et parfaitement dessinés.",
    price: "À partir de 25 €",
    priceNote: "brow lift",
    cover: "/images/regard-avant-apres.jpg",
    hero: "/images/regard-soin.jpg",
    side: "/images/regard-avant-apres.jpg",
    seo: {
      title: "Brow lift, rehaussement de sourcils | Meca Beauty",
      description:
        "Brow lift, restructuration et teinture des sourcils chez Meca Beauty by Anaïs, diplômée depuis septembre 2024. Un regard ouvert et des sourcils fournis, à partir de 25 €.",
    },
    tagline: "Le brow lift, pour un regard ouvert",
    intro: [
      "Le brow lift, aussi appelé rehaussement de sourcils, est un soin qui discipline, lifte et redessine les sourcils de façon naturelle, sans maquillage permanent.",
      "Grâce à une technique douce et à des produits spécifiques, les poils sont fixés dans une nouvelle direction : les sourcils paraissent plus fournis, plus lisses et parfaitement structurés. Le regard s'ouvre, pour un effet soigné et élégant.",
    ],
    offers: [
      { name: "Brow lift", text: "Les poils sont rehaussés et fixés pour des sourcils plus fournis et faciles à coiffer." },
      { name: "Restructuration", text: "Le tracé est redessiné pour mettre en valeur votre visage et votre regard." },
      { name: "Teinture", text: "Pour intensifier la couleur et densifier visuellement le sourcil." },
    ],
    steps: [
      { title: "Diagnostic", text: "On observe la forme de vos sourcils et de votre visage pour définir le tracé idéal." },
      { title: "Rehaussement", text: "Application des produits de lift : les poils sont disciplinés et fixés dans leur nouvelle direction." },
      { title: "Teinture et tracé", text: "Teinture si besoin, puis restructuration pour un dessin net et harmonieux." },
      { title: "Soin final", text: "Un soin nourrissant pour protéger le poil, et quelques conseils pour faire durer le résultat." },
    ],
    gallery: [{ title: "Avant / après", images: ["/images/regard-avant-apres.jpg", "/images/regard-soin.jpg"] }],
    faq: [
      {
        q: "Combien de temps dure un brow lift ?",
        a: "Le résultat tient en général 4 à 6 semaines, selon la nature de vos poils et la pousse.",
      },
      {
        q: "Est-ce que c'est douloureux ?",
        a: "Non, le brow lift est un soin doux et sans aiguille. Ce n'est pas du maquillage permanent.",
      },
      {
        q: "Y a-t-il des précautions après le soin ?",
        a: "On évite de mouiller et de maquiller les sourcils pendant 24 heures. Ensuite, un peu d'huile ou de soin nourrissant aide à garder des poils en bonne santé.",
      },
    ],
  },
  {
    slug: "epilation-au-fil",
    name: "Épilation au fil",
    short: "Une méthode naturelle et précise pour un tracé net, sur les sourcils comme sur le visage.",
    price: "À partir de 7 €",
    priceNote: "selon la zone",
    cover: "/images/fil-soin.jpg",
    hero: "/images/fil-soin.jpg",
    side: "/images/fil-materiel.jpg",
    seo: {
      title: "Épilation au fil : sourcils et visage | Meca Beauty",
      description:
        "Épilation au fil des sourcils et du visage chez Meca Beauty by Anaïs, diplômée depuis mai 2025. Une technique naturelle, précise et sans produit chimique, à partir de 7 €.",
    },
    tagline: "Précise, douce et naturelle",
    intro: [
      "L'épilation au fil est une méthode traditionnelle venue d'Inde et du Moyen-Orient. Elle permet une épilation précise et douce, sans produit chimique.",
      "Un fil de coton torsadé attrape et retire les poils à la racine, même les plus fins. Le tracé est net et parfaitement dessiné : idéal pour les sourcils, mais aussi pour le visage.",
    ],
    offers: [
      { name: "Sourcils", text: "Un tracé net qui respecte la forme naturelle de vos sourcils." },
      { name: "Lèvre supérieure", text: "Une peau nette, sans irritation liée à la cire." },
      { name: "Menton et joues", text: "Pour retirer les poils les plus fins, même le duvet." },
      { name: "Visage complet", text: "Un résultat uniforme et une peau douce sur tout le visage." },
    ],
    steps: [
      { title: "Tracé", text: "On définit ensemble la forme souhaitée, surtout pour les sourcils." },
      { title: "Épilation", text: "Le fil retire les poils à la racine, ligne par ligne, avec précision." },
      { title: "Apaisement", text: "Un soin apaisant pour calmer la peau après l'épilation." },
    ],
    gallery: [],
    faq: [
      {
        q: "Est-ce adapté aux peaux sensibles ?",
        a: "Oui, l'épilation au fil n'utilise ni cire ni produit chimique et n'agresse pas la peau. Elle convient à la plupart des peaux, y compris sensibles.",
      },
      {
        q: "Combien de temps dure le résultat ?",
        a: "Comme le poil est retiré à la racine, comptez en général 3 à 4 semaines avant la repousse.",
      },
    ],
  },
  {
    slug: "strass-dentaire",
    name: "Strass dentaire",
    short: "Un petit bijou posé sur la dent pour une touche d'éclat et d'originalité à votre sourire.",
    price: "À partir de 20 €",
    priceNote: "le strass",
    cover: "/images/strass.jpg",
    hero: "/images/strass.jpg",
    side: "/images/strass-sourire.jpg",
    seo: {
      title: "Strass dentaire | Meca Beauty",
      description:
        "Pose de strass dentaire chez Meca Beauty by Anaïs, diplômée depuis octobre 2025. Sans douleur, sans perçage et sans abîmer la dent, à partir de 20 €.",
    },
    tagline: "Un sourire qui brille",
    intro: [
      "Les strass dentaires sont de petits bijoux esthétiques posés délicatement sur la dent pour sublimer le sourire et apporter une touche d'originalité ou de glamour.",
      "La pose se fait sans douleur, sans percer et sans abîmer la dent : le strass est simplement collé avec un gel dentaire professionnel, puis durci à la lumière.",
    ],
    offers: [
      { name: "Strass solo", text: "Un seul strass pour une touche discrète et lumineuse." },
      { name: "Composition", text: "Plusieurs strass et formes à associer pour un sourire unique." },
    ],
    steps: [
      { title: "Choix du bijou", text: "On choisit ensemble le strass, sa taille et son emplacement." },
      { title: "Préparation", text: "La dent est nettoyée et séchée pour une adhérence parfaite." },
      { title: "Pose", text: "Le strass est fixé au gel dentaire professionnel, puis durci à la lumière." },
    ],
    gallery: [],
    faq: [
      {
        q: "Est-ce que ça abîme la dent ?",
        a: "Non. Il n'y a ni perçage ni meulage : le strass est collé à la surface de la dent naturelle.",
      },
      {
        q: "Combien de temps tient un strass ?",
        a: "Plusieurs mois, selon votre hygiène et votre alimentation. Il peut être retiré à tout moment sans abîmer l'émail.",
      },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
