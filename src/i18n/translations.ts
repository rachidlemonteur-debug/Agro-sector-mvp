export const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À Propos",
      products: "Nos Produits",
      contact: "Contact"
    },
    hero: {
      title: "L'Or Noir de Madagascar",
      subtitle: "Producteur et exportateur de Vanille Bourbon et d'épices d'exception, cultivés avec passion sur les terres fertiles de Madagascar.",
      cta1: "Découvrir nos produits",
      cta2: "Nous contacter"
    },
    aboutSnippet: {
      title: "Notre Histoire",
      text: "Fondée à Antananarivo, Tsara Terroir est née d'une passion pour la richesse des terres malgaches. Nous travaillons directement avec les coopératives locales pour vous offrir des produits 100% naturels, cultivés dans le respect des traditions et de l'environnement.",
      readMore: "En savoir plus sur nous"
    },
    featured: {
      title: "Nos Produits Phares",
      subtitle: "Une sélection de nos meilleures récoltes"
    },
    footer: {
      desc: "L'excellence agroalimentaire malgache, de nos plantations à votre table.",
      quickLinks: "Liens Rapides",
      contact: "Nous Contacter",
      rights: "Tous droits réservés."
    },
    about: {
      title: "À Propos de Tsara Terroir",
      subtitle: "Authenticité, Qualité et Équité",
      missionTitle: "Notre Mission",
      missionText: "Valoriser le savoir-faire agricole malgache en proposant des produits d'une qualité exceptionnelle, tout en assurant une rémunération juste aux producteurs locaux.",
      visionTitle: "Notre Vision",
      visionText: "Devenir la référence internationale des produits du terroir malgache, reconnue pour notre engagement éthique et environnemental.",
      valuesTitle: "Nos Valeurs",
      values: [
        { title: "Qualité Premium", desc: "Sélection rigoureuse des meilleures gousses et épices." },
        { title: "Éco-responsabilité", desc: "Pratiques agricoles durables et respectueuses de la biodiversité." },
        { title: "Commerce Équitable", desc: "Partenariats directs et transparents avec les paysans." },
        { title: "Authenticité", desc: "Des produits 100% naturels, sans additifs ni conservateurs." }
      ]
    },
    products: {
      title: "Notre Catalogue",
      subtitle: "Découvrez notre gamme de produits naturels de Madagascar",
      origin: "Origine :",
      benefits: "Avantages :",
      filters: {
        all: "Tous",
        vanilla: "Vanille",
        spices: "Épices",
        fruits: "Fruits",
        preserves: "Conserves"
      },
      sort: {
        label: "Trier par :",
        popularity: "Popularité",
        nameAsc: "Nom (A-Z)",
        nameDesc: "Nom (Z-A)"
      },
      items: [
        {
          id: "vanilla-bourbon",
          category: "vanilla",
          popularity: 100,
          name: "Gousses de Vanille Bourbon",
          desc: "Gousses charnues, souples et parfumées. Qualité Gourmet (Taux de vanilline > 1.8%).",
          origin: "Région SAVA, Madagascar",
          benefits: "Arôme intense, notes cacaotées, idéal pour la haute pâtisserie.",
          image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "vanilla-extract",
          category: "vanilla",
          popularity: 90,
          name: "Extrait Pur de Vanille",
          desc: "Extrait liquide concentré, obtenu par macération lente de nos meilleures gousses.",
          origin: "Antananarivo (Transformation)",
          benefits: "Facile d'utilisation, parfum constant, sans sucre ajouté.",
          image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "black-pepper",
          category: "spices",
          popularity: 85,
          name: "Poivre Noir Sauvage",
          desc: "Grains entiers récoltés à la main, séchés au soleil. Piquant et très aromatique.",
          origin: "Côte Est, Madagascar",
          benefits: "Riche en pipérine, notes boisées et fruitées.",
          image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "cinnamon",
          category: "spices",
          popularity: 80,
          name: "Cannelle de Ceylan (Mada)",
          desc: "Écorce fine et roulée à la main. Douce, chaude et subtilement sucrée.",
          origin: "Tamatave, Madagascar",
          benefits: "Antioxydant naturel, parfum délicat pour plats sucrés et salés.",
          image: "https://images.unsplash.com/photo-1556910110-a5a63dfd393c?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "dried-mango",
          category: "fruits",
          popularity: 75,
          name: "Mangue Séchée Naturelle",
          desc: "Tranches de mangues séchées au soleil, sans aucun sucre ajouté ni conservateur.",
          origin: "Nord, Madagascar",
          benefits: "Riche en vitamines et fibres, encas sain et énergétique.",
          image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "lychee-jam",
          category: "preserves",
          popularity: 70,
          name: "Confiture de Litchi Artisanale",
          desc: "Confiture préparée à l'ancienne avec des litchis frais gorgés de soleil.",
          origin: "Côte Est, Madagascar",
          benefits: "Saveur exotique unique, cuisson traditionnelle au chaudron.",
          image: "https://images.unsplash.com/photo-1581006908660-ea10f2f14c1b?q=80&w=800&auto=format&fit=crop"
        }
      ]
    },
    contact: {
      title: "Contactez-nous",
      subtitle: "Pour toute demande de devis, partenariat ou information, n'hésitez pas à nous écrire.",
      form: {
        name: "Nom complet",
        email: "Adresse e-mail",
        subject: "Sujet",
        message: "Votre message",
        submit: "Envoyer le message",
        success: "Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais."
      },
      info: {
        address: "Adresse",
        addressValue: "Lot II B 18, Ankorondrano, Antananarivo 101, Madagascar",
        phone: "Téléphone",
        phoneValue: "+261 34 00 000 00",
        email: "E-mail",
        emailValue: "contact@tsaraterroir.mg"
      }
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      products: "Our Products",
      contact: "Contact"
    },
    hero: {
      title: "The Black Gold of Madagascar",
      subtitle: "Producer and exporter of exceptional Bourbon Vanilla and spices, grown with passion on the fertile lands of Madagascar.",
      cta1: "Discover our products",
      cta2: "Contact us"
    },
    aboutSnippet: {
      title: "Our Story",
      text: "Founded in Antananarivo, Tsara Terroir was born from a passion for the richness of Malagasy lands. We work directly with local cooperatives to offer you 100% natural products, cultivated with respect for traditions and the environment.",
      readMore: "Learn more about us"
    },
    featured: {
      title: "Featured Products",
      subtitle: "A selection of our finest harvests"
    },
    footer: {
      desc: "Malagasy agribusiness excellence, from our plantations to your table.",
      quickLinks: "Quick Links",
      contact: "Contact Us",
      rights: "All rights reserved."
    },
    about: {
      title: "About Tsara Terroir",
      subtitle: "Authenticity, Quality, and Fairness",
      missionTitle: "Our Mission",
      missionText: "To promote Malagasy agricultural expertise by offering products of exceptional quality, while ensuring fair compensation for local producers.",
      visionTitle: "Our Vision",
      visionText: "To become the international reference for Malagasy terroir products, recognized for our ethical and environmental commitment.",
      valuesTitle: "Our Values",
      values: [
        { title: "Premium Quality", desc: "Rigorous selection of the best beans and spices." },
        { title: "Eco-responsibility", desc: "Sustainable agricultural practices that respect biodiversity." },
        { title: "Fair Trade", desc: "Direct and transparent partnerships with farmers." },
        { title: "Authenticity", desc: "100% natural products, without additives or preservatives." }
      ]
    },
    products: {
      title: "Our Catalog",
      subtitle: "Discover our range of natural products from Madagascar",
      origin: "Origin:",
      benefits: "Benefits:",
      filters: {
        all: "All",
        vanilla: "Vanilla",
        spices: "Spices",
        fruits: "Fruits",
        preserves: "Preserves"
      },
      sort: {
        label: "Sort by:",
        popularity: "Popularity",
        nameAsc: "Name (A-Z)",
        nameDesc: "Name (Z-A)"
      },
      items: [
        {
          id: "vanilla-bourbon",
          category: "vanilla",
          popularity: 100,
          name: "Bourbon Vanilla Beans",
          desc: "Plump, supple, and fragrant beans. Gourmet Quality (Vanillin content > 1.8%).",
          origin: "SAVA Region, Madagascar",
          benefits: "Intense aroma, cocoa notes, ideal for fine pastry.",
          image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "vanilla-extract",
          category: "vanilla",
          popularity: 90,
          name: "Pure Vanilla Extract",
          desc: "Concentrated liquid extract, obtained by slow maceration of our best beans.",
          origin: "Antananarivo (Processing)",
          benefits: "Easy to use, consistent flavor, no added sugar.",
          image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "black-pepper",
          category: "spices",
          popularity: 85,
          name: "Wild Black Pepper",
          desc: "Whole peppercorns hand-harvested, sun-dried. Pungent and highly aromatic.",
          origin: "East Coast, Madagascar",
          benefits: "Rich in piperine, woody and fruity notes.",
          image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "cinnamon",
          category: "spices",
          popularity: 80,
          name: "Ceylon Cinnamon (Mada)",
          desc: "Fine, hand-rolled bark. Sweet, warm, and subtly sugary.",
          origin: "Tamatave, Madagascar",
          benefits: "Natural antioxidant, delicate flavor for sweet and savory dishes.",
          image: "https://images.unsplash.com/photo-1556910110-a5a63dfd393c?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "dried-mango",
          category: "fruits",
          popularity: 75,
          name: "Natural Dried Mango",
          desc: "Sun-dried mango slices, without any added sugar or preservatives.",
          origin: "North, Madagascar",
          benefits: "Rich in vitamins and fibers, healthy and energetic snack.",
          image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=800&auto=format&fit=crop"
        },
        {
          id: "lychee-jam",
          category: "preserves",
          popularity: 70,
          name: "Artisanal Lychee Jam",
          desc: "Old-fashioned jam prepared with fresh sun-drenched lychees.",
          origin: "East Coast, Madagascar",
          benefits: "Unique exotic flavor, traditional cauldron cooking.",
          image: "https://images.unsplash.com/photo-1581006908660-ea10f2f14c1b?q=80&w=800&auto=format&fit=crop"
        }
      ]
    },
    contact: {
      title: "Contact Us",
      subtitle: "For any quote request, partnership, or information, please feel free to write to us.",
      form: {
        name: "Full Name",
        email: "Email Address",
        subject: "Subject",
        message: "Your Message",
        submit: "Send Message",
        success: "Your message has been sent successfully. We will get back to you as soon as possible."
      },
      info: {
        address: "Address",
        addressValue: "Lot II B 18, Ankorondrano, Antananarivo 101, Madagascar",
        phone: "Phone",
        phoneValue: "+261 34 00 000 00",
        email: "Email",
        emailValue: "contact@tsaraterroir.mg"
      }
    }
  }
};
