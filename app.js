/**
 * KWEZI KREATIV — Luthando Sigubudu
 * Exact 1:1 nabil.com Architecture with Full Categorized Vimeo Catalog (38 Films)
 *
 * - Home (#/): Full-bleed looping Kwezi Kreativ Showreel (Vimeo 1047825690)
 *   behind centered monumental KWEZI mark + split Film / Photo / Info header
 * - Film (#/film & #/film/category/:cat): 3000ms wrapAround featured playhead
 *   slider + minimalist editorial category filter (Showreels, Music Videos,
 *   Commercials, Fashion, Narrative) + 3-column 16:9 film archive
 * - Project (#/film/:slug & #/photo/:cat/:slug): Chromeless black Vimeo theatre
 *   & horizontal wrapAround grayscale-neighbor filmstrip
 * - Photo (#/photo & #/photo/:cat): Hover-backdrop index & true Masonry grid
 * - Info (#/info): Full-bleed inverted director bio & contact details
 */
(function () {
  "use strict";

  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  if (!isTouch) {
    document.documentElement.classList.add("no-touch");
  }

  /* ========================================================================
     1. FILM CATALOG (ALL 38 VERIFIED VIMEO VIDEOS — vimeo.com/user69543656)
     ======================================================================== */
  /* Primary 3-category header navigation (exact requested display titles) */
  const HEADER_NAV_CATEGORIES = [
    { slug: "music-videos", label: "Music Videos", href: "#/film/category/music-videos" },
    { slug: "commercials", label: "Commercials", href: "#/film/category/commercials" },
    { slug: "documentaries", label: "Documentaries", href: "#/film/category/documentaries" },
  ];

  /* Full internal category registry (preserving all existing records & direct routes) */
  const FILM_CATEGORIES = [
    { slug: "all", label: "All" },
    { slug: "showreels", label: "Showreels" },
    { slug: "music-videos", label: "Music Videos" },
    { slug: "commercials", label: "Commercials" },
    { slug: "fashion", label: "Fashion" },
    { slug: "documentaries", label: "Documentaries" },
    { slug: "narrative", label: "Documentaries" },
  ];

  const FILMS_CATALOG = [
    /* --- SHOWREELS (2) --- */
    {
      slug: "kwezi-kreativ-showreel",
      category: "showreels",
      title: "Kwezi Kreativ",
      subtitle: "Showreel — Directed by Luthando Sigubudu",
      vimeo: "1047825690",
      localVideo: "assets/videos/kwezi-kreativ-showreel.mp4",
      vimeothumbnail: "https://i.vimeocdn.com/video/1971855364-70d2c0c511f6e9c16425414992d7a6b00d1ceb56f3bd7efcb00f24fe878a4f51-d_640x360?&r=pad&region=us",
      duration: "00:59",
      date: "Jan 2025",
    },
    {
      slug: "luthando-sigubudu-showreel-2021-2",
      category: "showreels",
      title: "Luthando Sigubudu",
      subtitle: "Showreel 2021/2",
      vimeo: "769114262",
      vimeothumbnail: "https://i.vimeocdn.com/video/1601150040-38eab18cc4613b2c40717b5cc46bb203c55c1a935c479ef5a91b1f1eb02eb794-d_640x360?&r=pad&region=us",
      duration: "00:56",
      date: "Nov 2022",
    },

    /* --- NARRATIVE & DOCUMENTARIES (3) --- */
    {
      slug: "making-of-isitimela-sabantu-anthem",
      category: "narrative",
      title: "Isitimela Sabantu Anthem",
      subtitle: "The Making Of (Mini Doc)",
      vimeo: "1245395207",
      vimeothumbnail: "https://i.vimeocdn.com/video/2224503463-502e02f47f2f5503bebd8b6a3124ebe4973219613c800372fdb955c14ce18718-d_640x360?&r=pad&region=us",
      duration: "05:01",
      date: "Nov 2026",
    },
    {
      slug: "making-of-inkanyezi-nezinkanyezi-documentary",
      category: "narrative",
      title: "iNkanyezi NeZinkanyezi",
      subtitle: "The Making Of (Official Documentary)",
      localVideo: "assets/videos/making-of-inkanyezi-nezinkanyezi.mp4",
      youtube: "NwtZzqD3zbw",
      youtubeEmbedDisabled: true,
      externalUrl: "https://www.youtube.com/watch?v=NwtZzqD3zbw",
      vimeothumbnail: "https://i.ytimg.com/vi/NwtZzqD3zbw/maxresdefault.jpg",
      duration: "1:05:06",
      date: "May 2026",
    },
    {
      slug: "the-evolution-of-sjava",
      category: "narrative",
      title: "The Evolution of Sjava",
      subtitle: "Documentary Trailer",
      vimeo: "844194676",
      vimeothumbnail: "https://i.vimeocdn.com/video/1884099510-8532e033610caf0f5289c7fb377a6da72fbf2fc1a08fa13de8e8e16b4cb2ff67-d_640x360?&r=pad&region=us",
      duration: "00:59",
      date: "Jul 2023",
    },

    /* --- COMMERCIALS, BRAND FILMS & TRAILERS (22) --- */
    {
      slug: "prasa-x-sjava-back-to-school",
      category: "commercials",
      title: "PRASA x Sjava",
      subtitle: "Back To School",
      vimeo: "1238086052",
      vimeothumbnail: "https://i.vimeocdn.com/video/2217443527-2757d25ad29f9b771d647347175bc77eda3437f4fcb327f9d2a0753680bfc4a2-d_640x360?&r=pad&region=us",
      duration: "01:23",
      date: "Oct 2026",
    },
    {
      slug: "inkanyezi-nezinkanyezi-trailer",
      category: "commercials",
      title: "Inkanyezi Nezinkanyezi",
      subtitle: "Short Film Trailer",
      vimeo: "1158542257",
      vimeothumbnail: "https://i.vimeocdn.com/video/2148967334-6b2c8c9cb0d639db3c2e7b85a408e0122e4255085430a0ea757301ae2db4333e-d_640x360?&r=pad&region=us",
      duration: "01:56",
      date: "Jan 2026",
    },
    {
      slug: "prasa-x-sjava-isitimela-sabantu",
      category: "commercials",
      title: "PRASA x Sjava",
      subtitle: "Isitimela Sabantu",
      vimeo: "1145759514",
      vimeothumbnail: "https://i.vimeocdn.com/video/2094862479-5b4e0d8627eacd038367644e1beebb81c00205127145427c6cb3fb6866bea0a9-d_640x360?&r=pad&region=us",
      duration: "02:14",
      date: "Dec 2025",
    },
    {
      slug: "khosi-nkosi-nostalgia",
      category: "commercials",
      title: "Khosi Nkosi",
      subtitle: "Nostalgia (Fashion Film)",
      vimeo: "1124847345",
      vimeothumbnail: "https://i.vimeocdn.com/video/2066839873-8e4a1b79dd433a2fd2187f979992589b19c8591ddf182eedccc8d215f5f0c505-d_640x360?&r=pad&region=us",
      duration: "01:00",
      date: "Oct 2025",
    },
    {
      slug: "african-bank-umgidi",
      category: "commercials",
      title: "African Bank",
      subtitle: 'Umgidi 90" TVC',
      vimeo: "1092417051",
      vimeothumbnail: "https://i.vimeocdn.com/video/2025492437-3ef9808282556585a7923a1c0635f18a7f1935fe50ecd58f0397271c361f5292-d_640x360?&r=pad&region=us",
      duration: "01:30",
      date: "Jun 2025",
    },
    {
      slug: "african-bank-x-khosi-nkosi-africa-to-the-world",
      category: "commercials",
      title: "African Bank x Khosi Nkosi",
      subtitle: "Africa to the World",
      vimeo: "1092415415",
      vimeothumbnail: "https://i.vimeocdn.com/video/2025488642-f1c21c8eb03a7905810ccfc7b76320432b06c86c529f6d8c119e6490cab8f2b5-d_640x360?&r=pad&region=us",
      duration: "01:25",
      date: "Jun 2025",
    },
    {
      slug: "african-bank-x-khosi-nkosi-legacy",
      category: "commercials",
      title: "African Bank x Khosi Nkosi",
      subtitle: "Legacy Fashion Film",
      vimeo: "1066874108",
      vimeothumbnail: "https://i.vimeocdn.com/video/1994681259-bf7c7b73ec7df71835f68bc049a13f0c9e543fab27a91c0cb136e13d91982b0f-d_640x360?&r=pad&region=us",
      duration: "01:27",
      date: "Mar 2025",
    },
    {
      slug: "mustang-x-kwenzo-global-gallop",
      category: "commercials",
      title: "Mustang x Kwenzo",
      subtitle: "Global Gallop",
      vimeo: "1043909238",
      vimeothumbnail: "https://i.vimeocdn.com/video/1967204640-e54ce30c01ad4484d9ac83dc75b111ac351bee920f2c2c7057127286e52145e6-d_640x360?&r=pad&region=us",
      duration: "01:00",
      date: "Jan 2025",
    },
    {
      slug: "omega-x-sjava-commercial",
      category: "commercials",
      title: "Omega x Sjava",
      subtitle: "Commercial",
      vimeo: "970208521",
      vimeothumbnail: "https://i.vimeocdn.com/video/1883750836-e84e5de9a2269c2f9f28ea58107663e6cc9b8accb72ce96f60fc4c9348a82ad9-d_640x360?&r=pad&region=us",
      duration: "00:51",
      date: "Jun 2024",
    },
    {
      slug: "pasha-de-cartier",
      category: "commercials",
      title: "Pasha De Cartier",
      subtitle: "Campaign Film",
      vimeo: "878207493",
      vimeothumbnail: "https://i.vimeocdn.com/video/1744070689-9704bf2c7ba68385231a586a686d2b742b58c637c44661bd5698f3002e5ec044-d_640x360?&r=pad&region=us",
      duration: "00:40",
      date: "Oct 2023",
    },
    {
      slug: "sjava-isibuko-album-trailer",
      category: "commercials",
      title: "Sjava",
      subtitle: "Isibuko (Album Trailer)",
      vimeo: "795260805",
      vimeothumbnail: "https://i.vimeocdn.com/video/1601725537-f0dc9dad3ec07d31d8f041f398e78897a8c0fc68282fb615cde17622959d5a48-d_640x360?&r=pad&region=us",
      duration: "00:56",
      date: "Feb 2023",
    },
    {
      slug: "galxboy-ska-nyatsa",
      category: "commercials",
      title: "GalxBoy",
      subtitle: "Ska Nyatsa",
      vimeo: "795030731",
      vimeothumbnail: "https://i.vimeocdn.com/video/1601147767-74f92cc556de1b6d7bdcc48d711ed336a61983f95a70fe31990086714bddaba9-d_640x360?&r=pad&region=us",
      duration: "00:36",
      date: "Feb 2023",
    },
    {
      slug: "bathu-switch1120-promo",
      category: "commercials",
      title: "Bathu",
      subtitle: "Switch1120 Promo",
      vimeo: "753292001",
      vimeothumbnail: "https://i.vimeocdn.com/video/1513818144-0f1ae14dbb1d09623fc963df5cbbbb2e78432d2b5e7ca866d1b30070ba897728-d_640x360?&r=pad&region=us",
      duration: "00:30",
      date: "Sep 2022",
    },
    {
      slug: "bathu-switch1120-commercial",
      category: "commercials",
      title: "Bathu",
      subtitle: "Switch1120 Commercial",
      vimeo: "753291582",
      vimeothumbnail: "https://i.vimeocdn.com/video/1601726942-5386baae0a75b1e270d3e8c726a10b811a6011d60c1c8620bc737337d07c71cd-d_640x360?&r=pad&region=us",
      duration: "00:14",
      date: "Sep 2022",
    },
    {
      slug: "kwenzo-x-mitsubishi",
      category: "commercials",
      title: "Kwenzo x Mitsubishi",
      subtitle: "Commercial",
      vimeo: "730281255",
      vimeothumbnail: "https://i.vimeocdn.com/video/1469710162-410ff50e5015c43224491356c286f1f7e6a0eacca99efcc666231c32c3caffe4-d_640x360?&r=pad&region=us",
      duration: "00:52",
      date: "Jul 2022",
    },
    {
      slug: "fantom-201-commercial",
      category: "commercials",
      title: "Fantom 201",
      subtitle: "Commercial",
      vimeo: "730273903",
      vimeothumbnail: "https://i.vimeocdn.com/video/1469761353-9f39b924b7202c8da5e825d924bb957f75fbb6065ba2b35d4b56309674354d0e-d_640x360?&r=pad&region=us",
      duration: "00:57",
      date: "Jul 2022",
    },
    {
      slug: "pep-cell-digital-7",
      category: "commercials",
      title: "PEP Cell",
      subtitle: "Digital 7",
      vimeo: "730272801",
      vimeothumbnail: "https://i.vimeocdn.com/video/1469772708-d1381e985c101edd980e2f10e65cf68b6ca91eeee9e5ca2a2a59fd8a162aa50d-d_640x360?&r=pad&region=us",
      duration: "00:06",
      date: "Jul 2022",
    },
    {
      slug: "pep-cell-digital-6",
      category: "commercials",
      title: "PEP Cell",
      subtitle: "Digital 6",
      vimeo: "730271937",
      vimeothumbnail: "https://i.vimeocdn.com/video/1469691544-b6387484676441b2e5861ceebf31597204b37eb39ac23dd594ce6c78d64be58d-d_640x360?&r=pad&region=us",
      duration: "00:13",
      date: "Jul 2022",
    },
    {
      slug: "pep-cell-digital-5",
      category: "commercials",
      title: "PEP Cell",
      subtitle: "Digital 5",
      vimeo: "730270988",
      vimeothumbnail: "https://i.vimeocdn.com/video/1469761647-e8e71a7defdc6b9773462806c4a69b099e7084a401b3a309b0ca24e7b3887b32-d_640x360?&r=pad&region=us",
      duration: "00:09",
      date: "Jul 2022",
    },
    {
      slug: "pep-digital-1",
      category: "commercials",
      title: "PEP",
      subtitle: "Digital 1",
      vimeo: "729615782",
      vimeothumbnail: "https://i.vimeocdn.com/video/1468466828-b36aacb8a8f83481f0012f8c0b96ccef8ff2bbe79ce9b7352c8873f606d0ce07-d_640x360?&r=pad&region=us",
      duration: "00:09",
      date: "Jul 2022",
    },
    {
      slug: "pep-digital-3",
      category: "commercials",
      title: "PEP",
      subtitle: "Digital 3",
      vimeo: "729615718",
      vimeothumbnail: "https://i.vimeocdn.com/video/1468467417-77f8c3cdc0335a7da04bda57a4a99e3f0a391c753227d2865361d3b76513cbc0-d_640x360?&r=pad&region=us",
      duration: "00:04",
      date: "Jul 2022",
    },
    {
      slug: "pep-digital-4",
      category: "commercials",
      title: "PEP",
      subtitle: "Digital 4",
      vimeo: "729615675",
      vimeothumbnail: "https://i.vimeocdn.com/video/1468481752-327fc8fc197879288c3e56931d298d2b3234d08aa0e278deaa4a34060ed22434-d_640x360?&r=pad&region=us",
      duration: "00:09",
      date: "Jul 2022",
    },

    /* --- MUSIC VIDEOS (12) --- */
    {
      slug: "kelvin-momo-muziqal-chef-bo-gogo",
      category: "music-videos",
      title: "Kelvin Momo & Muziqal Chef",
      subtitle: "Bo Gogo (ft. Thatohatsi & Tracy)",
      vimeo: "1112861787",
      vimeothumbnail: "https://i.vimeocdn.com/video/2051227982-3a9d5de630f5f6fab53f54e5257e4a0e033c9fc55648592cd500593c9dc00db7-d_640x360?&r=pad&region=us",
      duration: "05:01",
      date: "Aug 2025",
    },
    {
      slug: "usimamane-ft-sjava-uvalo",
      category: "music-videos",
      title: "Usimamane",
      subtitle: "Uvalo (ft. Sjava)",
      vimeo: "1033165793",
      vimeothumbnail: "https://i.vimeocdn.com/video/1954242116-8e0950bafc33fae963ab4e1ec5b4cf14fb85a831cea4ae0412636e5c5908b41d-d_640x360?&r=pad&region=us",
      duration: "03:49",
      date: "Nov 2024",
    },
    {
      slug: "sjava-the-qwellers-typhoon",
      category: "music-videos",
      title: "Sjava & The Qwellers",
      subtitle: "Typhoon (ft. Sastii, LaCabra, Lowfeye & Blue Papi)",
      vimeo: "970137627",
      vimeothumbnail: "https://i.vimeocdn.com/video/1883745584-ca21ed5f022e25e9b4d672c9134fcda2b6de404b077f4ef37001031a7fec8e3d-d_640x360?&r=pad&region=us",
      duration: "03:59",
      date: "Jun 2024",
    },
    {
      slug: "sjava-udumakahle-anzo-amakhehla",
      category: "music-videos",
      title: "Sjava, Udumakahle & Anzo",
      subtitle: "Amakhehla (ft. Vernotile)",
      vimeo: "929492054",
      vimeothumbnail: "https://i.vimeocdn.com/video/1825566397-28e01b3f6eb879ce60f087a18cd288ad4824717763d93fdade779eddfaf06ef9-d_640x360?&r=pad&region=us",
      duration: "04:28",
      date: "Apr 2024",
    },
    {
      slug: "sjava-q-twins-mzukulu-isoka",
      category: "music-videos",
      title: "Sjava, Q Twins & Mzukulu",
      subtitle: "Isoka",
      vimeo: "918263702",
      vimeothumbnail: "https://i.vimeocdn.com/video/1807014773-70a1860c3477f9a15190a6b2068d9c23a1a05a61eb066b3c9dbae3b1ca723435-d_640x360?&r=pad&region=us",
      duration: "05:25",
      date: "Mar 2024",
    },
    {
      slug: "ubhoko-film-intro",
      category: "music-videos",
      title: "Ubhoko",
      subtitle: "Film Intro",
      vimeo: "891395513",
      vimeothumbnail: "https://i.vimeocdn.com/video/1764050607-520abc616fc97c14c42248817940187cbd57d49d4d388bddde413779a1355dca-d_640x360?&r=pad&region=us",
      duration: "01:25",
      date: "Dec 2023",
    },
    {
      slug: "sjava-umcebo",
      category: "music-videos",
      title: "Sjava",
      subtitle: "Umcebo",
      vimeo: "875168615",
      vimeothumbnail: "https://i.vimeocdn.com/video/1739601165-eb4725df9c3faee479ced1a32b26917f98574470aa4bbe326acf343b01bfaad1-d_640x360?&r=pad&region=us",
      duration: "03:52",
      date: "Oct 2023",
    },
    {
      slug: "sjava-amavaka",
      category: "music-videos",
      title: "Sjava",
      subtitle: "Amavaka",
      vimeo: "851071742",
      vimeothumbnail: "https://i.vimeocdn.com/video/1705652914-cf6ba67a2233156eb9117ed44242473161b2664fa91481d011c6d515cb6ee713-d_640x360?&r=pad&region=us",
      duration: "03:54",
      date: "Aug 2023",
    },
    {
      slug: "mnqobi-yazo-ukwenza-yenza",
      category: "music-videos",
      title: "Mnqobi Yazo",
      subtitle: "Ukwenza Yenza",
      vimeo: "795032838",
      vimeothumbnail: "https://i.vimeocdn.com/video/1601698447-9efaf9a5d08a192637af58c0502bb0851ac9eecb21b22e417748c8ab8d4cb17f-d_640x360?&r=pad&region=us",
      duration: "03:47",
      date: "Feb 2023",
    },
    {
      slug: "kid-x-african-woman",
      category: "music-videos",
      title: "Kid X",
      subtitle: "African Woman (ft. Mbalenhle Mdluli)",
      vimeo: "738569332",
      vimeothumbnail: "https://i.vimeocdn.com/video/1486211192-ab630d988829e700720f4f232d0e6e5280cc2d3f2d5c080a5712407673ae7c34-d_640x360?&r=pad&region=us",
      duration: "05:16",
      date: "Aug 2022",
    },
    {
      slug: "mnqobi-yazo-zamalek",
      category: "music-videos",
      title: "Mnqobi Yazo",
      subtitle: "Zamalek (ft. Big Zulu)",
      vimeo: "730304604",
      vimeothumbnail: "https://i.vimeocdn.com/video/1601702383-2395174482c678ef4a27284aa1d888357d18e1d69f17f7fe0064d2edb8955f04-d_640x360?&r=pad&region=us",
      duration: "04:18",
      date: "Jul 2022",
    },
    {
      slug: "mnqobi-yazo-emgodini",
      category: "music-videos",
      title: "Mnqobi Yazo",
      subtitle: "eMgodini (ft. Musiholiq)",
      vimeo: "730282060",
      vimeothumbnail: "https://i.vimeocdn.com/video/1469760469-984677a6e5aa9f6d5cd989b20736132d2799171d2d40b4efcf5143f7903865a3-d_640x360?&r=pad&region=us",
      duration: "04:22",
      date: "Jul 2022",
    },
  ];

  // Order "All" chronologically (matching Vimeo profile newest-first, with Showreel leading)
  const ALL_FILMS_ORDER = [
    "/film/kwezi-kreativ-showreel",
    "/film/making-of-isitimela-sabantu-anthem",
    "/film/prasa-x-sjava-back-to-school",
    "/film/making-of-inkanyezi-nezinkanyezi-documentary",
    "/film/inkanyezi-nezinkanyezi-trailer",
    "/film/prasa-x-sjava-isitimela-sabantu",
    "/film/khosi-nkosi-nostalgia",
    "/film/kelvin-momo-muziqal-chef-bo-gogo",
    "/film/african-bank-umgidi",
    "/film/african-bank-x-khosi-nkosi-africa-to-the-world",
    "/film/african-bank-x-khosi-nkosi-legacy",
    "/film/mustang-x-kwenzo-global-gallop",
    "/film/usimamane-ft-sjava-uvalo",
    "/film/omega-x-sjava-commercial",
    "/film/sjava-the-qwellers-typhoon",
    "/film/sjava-udumakahle-anzo-amakhehla",
    "/film/sjava-q-twins-mzukulu-isoka",
    "/film/ubhoko-film-intro",
    "/film/pasha-de-cartier",
    "/film/sjava-umcebo",
    "/film/sjava-amavaka",
    "/film/the-evolution-of-sjava",
    "/film/sjava-isibuko-album-trailer",
    "/film/mnqobi-yazo-ukwenza-yenza",
    "/film/galxboy-ska-nyatsa",
    "/film/luthando-sigubudu-showreel-2021-2",
    "/film/bathu-switch1120-promo",
    "/film/bathu-switch1120-commercial",
    "/film/kid-x-african-woman",
    "/film/mnqobi-yazo-zamalek",
    "/film/mnqobi-yazo-emgodini",
    "/film/kwenzo-x-mitsubishi",
    "/film/fantom-201-commercial",
    "/film/pep-cell-digital-7",
    "/film/pep-cell-digital-6",
    "/film/pep-cell-digital-5",
    "/film/pep-digital-1",
    "/film/pep-digital-3",
    "/film/pep-digital-4",
  ];

  /* ========================================================================
     2. NORMALIZED CONTENT-STATE GRAPH (lib/content-state.js parity)
     ======================================================================== */
  const CONTENT_STATE = {
    "*": {
      _loaded: true,
      title: "Kwezi Kreativ",
      opengraph: {
        description: "Kwezi Kreativ — Film Director Luthando Sigubudu",
        image: "https://i.vimeocdn.com/video/1971855364-70d2c0c511f6e9c16425414992d7a6b00d1ceb56f3bd7efcb00f24fe878a4f51-d_640x360?&r=pad&region=us",
      },
      navigation: [
        { url: "#/film", title: "Film", match: "/film" },
        { url: "#/photo", title: "Photo", match: "/photo" },
        { url: "#/about", title: "About", match: "/about" },
      ],
      footer: `
        <div class="footer-social" aria-label="Kwezi Kreativ contact links">
          <a class="footer-icon-link" href="https://www.instagram.com/kwezi_kreativ/" target="_blank" rel="noopener noreferrer" aria-label="Kwezi Kreativ on Instagram (@kwezi_kreativ)" title="Instagram — @kwezi_kreativ">
            <svg class="footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5"></rect>
              <circle cx="12" cy="12" r="4.2"></circle>
              <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none"></circle>
            </svg>
          </a>
          <a class="footer-icon-link" href="mailto:info@kwezikreativ.com" aria-label="Email Kwezi Kreativ (info@kwezikreativ.com)" title="Email — info@kwezikreativ.com">
            <svg class="footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2.5" y="4.5" width="19" height="15" rx="2"></rect>
              <polyline points="3.2,5.8 12,12.6 20.8,5.8"></polyline>
            </svg>
          </a>
        </div>
      `,
    },

    "/": {
      _loaded: true,
      url: "#/",
      title: "Kwezi Kreativ",
      showreelVimeo: "1047825690",
      localShowreel: "assets/videos/kwezi-kreativ-showreel-bg.mp4",
      thumbnail: "hero",
      files: {
        hero: {
          url: "https://i.vimeocdn.com/video/1971855364-70d2c0c511f6e9c16425414992d7a6b00d1ceb56f3bd7efcb00f24fe878a4f51-d_640x360?&r=pad&region=us",
          width: 1920,
          height: 1080,
          ratio: 56.25,
        },
      },
    },

    "/film": {
      _loaded: true,
      url: "#/film",
      title: "Film",
      featured: [
        "/film/kwezi-kreativ-showreel",
        "/film/prasa-x-sjava-isitimela-sabantu",
        "/film/african-bank-umgidi",
        "/film/khosi-nkosi-nostalgia",
        "/film/kelvin-momo-muziqal-chef-bo-gogo",
        "/film/inkanyezi-nezinkanyezi-trailer",
      ],
      pages: ALL_FILMS_ORDER,
    },

    "/photo": {
      _loaded: true,
      url: "#/photo",
      title: "Photo",
      pages: [
        "/photo/on-set",
        "/photo/cinematography",
        "/photo/editorial-stills",
        "/photo/portraits",
      ],
    },

    "/photo/on-set": {
      _loaded: true,
      url: "#/photo/on-set",
      parent: "#/photo",
      title: "On Set",
      thumbnail: "cover",
      files: {
        cover: { url: "assets/film-still-2.jpg", ratio: 66, width: 1920, height: 1080 },
      },
      pages: [
        "/photo/on-set/video-village-nights",
        "/photo/on-set/soundstage-choreography",
        "/photo/on-set/slate-and-lighting",
        "/photo/on-set/joburg-unit-stills",
      ],
    },

    "/photo/cinematography": {
      _loaded: true,
      url: "#/photo/cinematography",
      parent: "#/photo",
      title: "Cinematography",
      thumbnail: "cover",
      files: {
        cover: { url: "assets/film-still-1.jpg", ratio: 62, width: 1920, height: 1080 },
      },
      pages: [
        "/photo/cinematography/arri-prime-optics",
        "/photo/cinematography/aerial-dusk-cape",
        "/photo/cinematography/handheld-unit-a",
        "/photo/cinematography/anamorphic-tests",
      ],
    },

    "/photo/editorial-stills": {
      _loaded: true,
      url: "#/photo/editorial-stills",
      parent: "#/photo",
      title: "Editorial",
      thumbnail: "cover",
      files: {
        cover: { url: "assets/kwezi-hero-bg.jpg", ratio: 74, width: 1024, height: 576 },
      },
      pages: [
        "/photo/editorial-stills/sovereign-35mm",
        "/photo/editorial-stills/horizon-frames",
        "/photo/on-set/slate-and-lighting",
        "/photo/on-set/video-village-nights",
      ],
    },

    "/photo/portraits": {
      _loaded: true,
      url: "#/photo/portraits",
      parent: "#/photo",
      title: "Portraits",
      thumbnail: "cover",
      files: {
        cover: { url: "assets/film-still-lead.jpg", ratio: 120, width: 1920, height: 1080 },
      },
      pages: [
        "/photo/portraits/behind-the-eyepiece",
        "/photo/portraits/shoulder-rig-studies",
        "/photo/portraits/location-operators",
        "/photo/editorial-stills/sovereign-35mm",
      ],
    },

    /* Photo Lookbook Projects */
    "/photo/on-set/video-village-nights": {
      _loaded: true,
      url: "#/photo/on-set/video-village-nights",
      parent: "#/photo/on-set",
      title: "Video Village",
      subtitle: "Night Unit",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3", "f4", "f5"],
      files: {
        f1: { url: "assets/film-still-2.jpg", width: 1920, height: 1080, ratio: 64 },
        f2: { url: "assets/film-still-1.jpg", width: 1920, height: 1080, ratio: 56 },
        f3: { url: "assets/film-still-4.jpg", width: 1920, height: 1080, ratio: 56 },
        f4: { url: "assets/director-portrait-2.jpg", width: 1600, height: 1067, ratio: 67 },
        f5: { url: "assets/film-still-3.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/on-set/soundstage-choreography": {
      _loaded: true,
      url: "#/photo/on-set/soundstage-choreography",
      parent: "#/photo/on-set",
      title: "Soundstage",
      subtitle: "Steadicam",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3", "f4"],
      files: {
        f1: { url: "assets/film-still-3.jpg", width: 1920, height: 1080, ratio: 112 },
        f2: { url: "assets/film-still-lead.jpg", width: 1920, height: 1080, ratio: 56 },
        f3: { url: "assets/director-portrait-1.jpg", width: 1600, height: 1067, ratio: 67 },
        f4: { url: "assets/film-still-5.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/on-set/slate-and-lighting": {
      _loaded: true,
      url: "#/photo/on-set/slate-and-lighting",
      parent: "#/photo/on-set",
      title: "Scene 07",
      subtitle: "Take 01",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3", "f4"],
      files: {
        f1: { url: "assets/film-still-4.jpg", width: 1920, height: 1080, ratio: 78 },
        f2: { url: "assets/film-still-2.jpg", width: 1920, height: 1080, ratio: 56 },
        f3: { url: "assets/film-still-1.jpg", width: 1920, height: 1080, ratio: 56 },
        f4: { url: "assets/kwezi-hero-bg.jpg", width: 1024, height: 576, ratio: 56 },
      },
    },

    "/photo/on-set/joburg-unit-stills": {
      _loaded: true,
      url: "#/photo/on-set/joburg-unit-stills",
      parent: "#/photo/on-set",
      title: "Unit A",
      subtitle: "Johannesburg",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3", "f4"],
      files: {
        f1: { url: "assets/director-portrait-2.jpg", width: 1600, height: 1067, ratio: 92 },
        f2: { url: "assets/director-portrait-1.jpg", width: 1600, height: 1067, ratio: 67 },
        f3: { url: "assets/film-still-1.jpg", width: 1920, height: 1080, ratio: 56 },
        f4: { url: "assets/film-still-lead.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/cinematography/arri-prime-optics": {
      _loaded: true,
      url: "#/photo/cinematography/arri-prime-optics",
      parent: "#/photo/cinematography",
      title: "ARRI & Primes",
      subtitle: "Camera Builds",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3", "f4"],
      files: {
        f1: { url: "assets/film-still-1.jpg", width: 1920, height: 1080, ratio: 68 },
        f2: { url: "assets/film-still-lead.jpg", width: 1920, height: 1080, ratio: 56 },
        f3: { url: "assets/director-portrait-1.jpg", width: 1600, height: 1067, ratio: 67 },
        f4: { url: "assets/director-portrait-2.jpg", width: 1600, height: 1067, ratio: 67 },
      },
    },

    "/photo/cinematography/aerial-dusk-cape": {
      _loaded: true,
      url: "#/photo/cinematography/aerial-dusk-cape",
      parent: "#/photo/cinematography",
      title: "Atlantic Dusk",
      subtitle: "Aerial Unit",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3", "f4"],
      files: {
        f1: { url: "assets/film-still-5.jpg", width: 1920, height: 1080, ratio: 106 },
        f2: { url: "assets/kwezi-hero-bg.jpg", width: 1024, height: 576, ratio: 56 },
        f3: { url: "assets/film-still-2.jpg", width: 1920, height: 1080, ratio: 56 },
        f4: { url: "assets/film-still-3.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/cinematography/handheld-unit-a": {
      _loaded: true,
      url: "#/photo/cinematography/handheld-unit-a",
      parent: "#/photo/cinematography",
      title: "Handheld Unit",
      subtitle: "Documentary",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3"],
      files: {
        f1: { url: "assets/director-portrait-1.jpg", width: 1600, height: 1067, ratio: 86 },
        f2: { url: "assets/director-portrait-2.jpg", width: 1600, height: 1067, ratio: 67 },
        f3: { url: "assets/film-still-3.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/cinematography/anamorphic-tests": {
      _loaded: true,
      url: "#/photo/cinematography/anamorphic-tests",
      parent: "#/photo/cinematography",
      title: "Anamorphic 2x",
      subtitle: "Optics",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3"],
      files: {
        f1: { url: "assets/film-still-lead.jpg", width: 1920, height: 1080, ratio: 72 },
        f2: { url: "assets/film-still-1.jpg", width: 1920, height: 1080, ratio: 56 },
        f3: { url: "assets/film-still-4.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/editorial-stills/sovereign-35mm": {
      _loaded: true,
      url: "#/photo/editorial-stills/sovereign-35mm",
      parent: "#/photo/editorial-stills",
      title: "Sovereign 35mm",
      subtitle: "Celluloid",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3", "f4"],
      files: {
        f1: { url: "assets/kwezi-hero-bg.jpg", width: 1024, height: 576, ratio: 62 },
        f2: { url: "assets/film-still-5.jpg", width: 1920, height: 1080, ratio: 56 },
        f3: { url: "assets/film-still-2.jpg", width: 1920, height: 1080, ratio: 56 },
        f4: { url: "assets/film-still-lead.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/editorial-stills/horizon-frames": {
      _loaded: true,
      url: "#/photo/editorial-stills/horizon-frames",
      parent: "#/photo/editorial-stills",
      title: "Horizon Frames",
      subtitle: "Color Pulls",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3"],
      files: {
        f1: { url: "assets/film-still-5.jpg", width: 1920, height: 1080, ratio: 100 },
        f2: { url: "assets/film-still-1.jpg", width: 1920, height: 1080, ratio: 56 },
        f3: { url: "assets/film-still-4.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/portraits/behind-the-eyepiece": {
      _loaded: true,
      url: "#/photo/portraits/behind-the-eyepiece",
      parent: "#/photo/portraits",
      title: "Behind the Eyepiece",
      subtitle: "Directors",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3", "f4"],
      files: {
        f1: { url: "assets/film-still-lead.jpg", width: 1920, height: 1080, ratio: 118 },
        f2: { url: "assets/director-portrait-1.jpg", width: 1600, height: 1067, ratio: 67 },
        f3: { url: "assets/director-portrait-2.jpg", width: 1600, height: 1067, ratio: 67 },
        f4: { url: "assets/film-still-4.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/portraits/shoulder-rig-studies": {
      _loaded: true,
      url: "#/photo/portraits/shoulder-rig-studies",
      parent: "#/photo/portraits",
      title: "Rig Studies",
      subtitle: "Production Crew",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3"],
      files: {
        f1: { url: "assets/director-portrait-1.jpg", width: 1600, height: 1067, ratio: 75 },
        f2: { url: "assets/director-portrait-2.jpg", width: 1600, height: 1067, ratio: 67 },
        f3: { url: "assets/film-still-3.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/photo/portraits/location-operators": {
      _loaded: true,
      url: "#/photo/portraits/location-operators",
      parent: "#/photo/portraits",
      title: "Location Unit",
      subtitle: "Field Stills",
      thumbnail: "f1",
      slides: ["f1", "f2", "f3"],
      files: {
        f1: { url: "assets/director-portrait-2.jpg", width: 1600, height: 1067, ratio: 95 },
        f2: { url: "assets/film-still-1.jpg", width: 1920, height: 1080, ratio: 56 },
        f3: { url: "assets/film-still-2.jpg", width: 1920, height: 1080, ratio: 56 },
      },
    },

    "/about": {
      _loaded: true,
      url: "#/about",
      title: "About",
      thumbnail: "bg",
      files: {
        bg: { url: "assets/kwezi-info-bg.jpg", width: 1920, height: 1080, ratio: 56.25 },
      },
      text: `
        <section class="info-section info-bio-section" aria-labelledby="aboutBioHeading">
          <h1 class="info-eyebrow" id="aboutBioHeading">About Kwezi Kreativ</h1>
          <p class="info-bio-lead">Fede! Straight from the ekasi, Kwezi Kreativ is a bespoke film production company specialising in commercials, music videos, documentaries and content creation led by visionary film director, Luthando Sigubudu. We aim at producing ground-breaking, unconventional, edgy and thought provoking visual work for daring artists, brands and those who simply love telling beautiful stories through visuals.</p>
          <p class="info-bio-copy">Our visual style aims at changing narratives or perspective of the viewer regarding certain topics while bringing overall entertainment.</p>
        </section>
        <section class="info-section info-team-section" aria-labelledby="infoTeamHeading">
          <h2 class="info-eyebrow" id="infoTeamHeading">The People Behind Kwezi Kreativ</h2>
          <div class="info-team-grid">
            <article class="info-team-member">
              <div class="info-member-photo">
                <img src="assets/team-luthando-sigubudu.jpg" alt="Luthando Sigubudu — Founder / Director" loading="eager">
              </div>
              <h2 class="info-member-name">Luthando Sigubudu</h2>
              <p class="info-member-role">Founder / Director</p>
              <p class="info-member-social">
                <a class="info-icon-link" href="https://www.instagram.com/sgubz/" target="_blank" rel="noopener noreferrer" aria-label="Luthando Sigubudu on Instagram @sgubz">
                  <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5"></rect>
                    <circle cx="12" cy="12" r="4.2"></circle>
                    <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none"></circle>
                  </svg>
                  <span class="info-link-text">@sgubz</span>
                </a>
              </p>
            </article>
            <article class="info-team-member">
              <div class="info-member-photo">
                <img src="assets/team-thando-jebese.jpg" alt="Thando Jebese — Producer / Production Manager" loading="eager">
              </div>
              <h2 class="info-member-name">Thando Jebese</h2>
              <p class="info-member-role">Producer / Production Manager</p>
              <p class="info-member-social">
                <a class="info-icon-link" href="https://www.instagram.com/tidoworldwide/" target="_blank" rel="noopener noreferrer" aria-label="Thando Jebese on Instagram @tidoworldwide">
                  <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5"></rect>
                    <circle cx="12" cy="12" r="4.2"></circle>
                    <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none"></circle>
                  </svg>
                  <span class="info-link-text">@tidoworldwide</span>
                </a>
              </p>
            </article>
          </div>
        </section>
        <section class="info-section info-meta-centered" aria-label="Inquiries and representation">
          <div class="info-meta-block">
            <h2 class="info-eyebrow">Inquiries &amp; Representation</h2>
            <p>
              <a class="info-icon-link" href="mailto:info@kwezikreativ.com">
                <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2.5" y="4.5" width="19" height="15" rx="2"></rect>
                  <polyline points="3.2,5.8 12,12.6 20.8,5.8"></polyline>
                </svg>
                <span class="info-link-text">info@kwezikreativ.com</span>
              </a>
            </p>
            <p class="info-company-social">
              <a class="info-icon-link" href="https://www.instagram.com/kwezi_kreativ/" target="_blank" rel="noopener noreferrer" aria-label="Kwezi Kreativ on Instagram @kwezi_kreativ">
                <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5"></rect>
                  <circle cx="12" cy="12" r="4.2"></circle>
                  <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none"></circle>
                </svg>
                <span class="info-link-text">@kwezi_kreativ</span>
              </a>
            </p>
            <p class="info-location">
              <svg class="info-icon info-icon-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"></path>
                <circle cx="12" cy="10" r="2.3"></circle>
              </svg>
              <span>Johannesburg, South Africa</span>
            </p>
          </div>
        </section>
      `,
    },
  };

  // Register all films into CONTENT_STATE by normalized route key
  FILMS_CATALOG.forEach((f) => {
    const key = `/film/${f.slug}`;
    CONTENT_STATE[key] = {
      _loaded: true,
      url: `#${key}`,
      parent: "#/film",
      category: f.category,
      title: f.title,
      subtitle: f.subtitle,
      vimeo: f.vimeo || null,
      youtube: f.youtube || null,
      youtubeEmbedDisabled: Boolean(f.youtubeEmbedDisabled),
      externalUrl: f.externalUrl || null,
      localVideo: f.localVideo || null,
      vimeothumbnail: f.vimeothumbnail,
      duration: f.duration,
      date: f.date,
    };
  });

  // Track last active film category so closing a film returns to the user's filter
  let lastFilmBackHash = "#/film";

  /* Exact lib/content-state-getters.js helpers */
  const store = {
    getPage(key) {
      return CONTENT_STATE[key];
    },
    getPages(keys) {
      return Array.isArray(keys)
        ? keys.map((k) => CONTENT_STATE[k]).filter(Boolean)
        : [];
    },
    getFilmsByCategory(catSlug) {
      const all = this.getPages(CONTENT_STATE["/film"].pages);
      if (!catSlug || catSlug === "all") return all;
      // Map Narrative projects into Documentaries presentation without deleting or duplicating records
      if (catSlug === "documentaries" || catSlug === "narrative") {
        const seen = new Set();
        return all.filter((f) => {
          const match = f.category === "documentaries" || f.category === "narrative";
          if (!match || seen.has(f.url)) return false;
          seen.add(f.url);
          return true;
        });
      }
      return all.filter((f) => f.category === catSlug);
    },
    getThumbnail(page) {
      if (!page) return undefined;
      if (page.vimeothumbnail) return { url: page.vimeothumbnail, ratio: 56 };
      if (page.thumbnail && page.files && page.files[page.thumbnail]) {
        return page.files[page.thumbnail];
      }
      if (page.files) {
        const vals = Array.isArray(page.files) ? page.files : Object.values(page.files);
        if (vals.length) return vals[0];
      }
      return undefined;
    },
    getSlideImages(page) {
      if (!page || !Array.isArray(page.slides)) return [];
      return page.slides
        .map((key) => (page.files ? page.files[key] : null))
        .filter(Boolean);
    },
    getFileCount(page) {
      if (!page || !page.files) return 0;
      return Object.keys(page.files).length;
    },
  };

  /* ========================================================================
     3. TRUE SHORTEST-COLUMN MASONRY (Exact Photos.vue v-masonry Parity)
     ======================================================================== */
  function createMasonry(containerEl) {
    if (!containerEl) return { destroy() {} };

    function getCols(w) {
      if (w >= 1280) return 4;
      if (w >= 1024) return 3;
      if (w >= 400) return 2;
      return 1;
    }

    function layout() {
      const tiles = Array.from(containerEl.querySelectorAll(".entry"));
      if (!tiles.length) {
        containerEl.style.height = "0px";
        return;
      }
      const cw = containerEl.clientWidth;
      if (!cw) return;

      const cols = getCols(window.innerWidth);
      const colW = cw / cols;
      const colHeights = new Array(cols).fill(0);

      containerEl.classList.add("is-masonry-ready");

      tiles.forEach((tile) => {
        let col = 0;
        for (let i = 1; i < cols; i++) {
          if (colHeights[i] < colHeights[col]) col = i;
        }
        tile.style.width = `${colW}px`;
        const x = col * colW;
        const y = colHeights[col];
        tile.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        colHeights[col] = y + tile.offsetHeight;
      });

      containerEl.style.height = `${Math.max(0, ...colHeights)}px`;
    }

    let raf = null;
    function schedule() {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        raf = null;
        layout();
      });
    }

    let ro = null;
    if (typeof ResizeObserver === "function") {
      ro = new ResizeObserver(schedule);
      ro.observe(containerEl);
    }
    window.addEventListener("resize", schedule);
    schedule();
    setTimeout(schedule, 120);

    return {
      destroy() {
        if (raf) cancelAnimationFrame(raf);
        if (ro) ro.disconnect();
        window.removeEventListener("resize", schedule);
      },
    };
  }

  /* ========================================================================
     4. FILMS FEATURED SLIDER (Exact Films.vue + SlideItem.vue)
     ======================================================================== */
  function mountFilmsSlider(containerEl, featuredKeys) {
    const films = store.getPages(featuredKeys);
    if (!containerEl || !films.length) return { destroy() {} };

    const wrapAround = films.length > 1;
    const rendered = wrapAround
      ? [films[films.length - 1], ...films, films[0]]
      : [...films];

    let vIndex = wrapAround ? 1 : 0;
    let timer = null;
    let snapTimer = null;
    let isHovered = false;
    let isDragging = false;
    let startX = 0;
    let dragDelta = 0;

    containerEl.innerHTML = `
      <div class="films-slider-viewport">
        <div class="films-slider-track">
          ${rendered
            .map((f, idx) => {
              const logical = wrapAround
                ? (idx - 1 + films.length) % films.length
                : idx;
              const thumb = store.getThumbnail(f);
              return `
                <div class="slide-entry" data-logical="${logical}" style="background-image: url('${thumb ? thumb.url : ""}')">
                  <a href="${f.url}" aria-label="${f.title} — ${f.subtitle || ""}"></a>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
      <div class="slider-title">
        <div class="title">${films[0].title}</div>
        <div class="subtitle">${films[0].subtitle || ""}</div>
      </div>
    `;

    const viewport = containerEl.querySelector(".films-slider-viewport");
    const track = containerEl.querySelector(".films-slider-track");
    const titleBox = containerEl.querySelector(".slider-title");
    const titleEl = titleBox.querySelector(".title");
    const subEl = titleBox.querySelector(".subtitle");

    function getLogical(idx) {
      if (!wrapAround) return idx;
      return ((idx - 1) % films.length + films.length) % films.length;
    }

    function syncTitle(logical) {
      const slide = films[logical];
      if (!slide) return;
      titleEl.textContent = slide.title || "";
      subEl.textContent = slide.subtitle || "";
    }

    function applyTransform(idx, animate) {
      if (animate === false) {
        track.classList.add("no-transition");
        track.style.transform = `translate3d(-${idx * 100}%, 0, 0)`;
        void track.offsetWidth;
        track.classList.remove("no-transition");
      } else {
        track.style.transform = `translate3d(-${idx * 100}%, 0, 0)`;
      }
    }

    function goTo(nextIdx, animate) {
      if (snapTimer) {
        clearTimeout(snapTimer);
        snapTimer = null;
      }
      vIndex = wrapAround
        ? Math.max(0, Math.min(rendered.length - 1, nextIdx))
        : ((nextIdx % films.length) + films.length) % films.length;

      applyTransform(vIndex, animate);
      syncTitle(getLogical(vIndex));

      if (wrapAround && (vIndex === 0 || vIndex === rendered.length - 1)) {
        const canonical = vIndex === 0 ? films.length : 1;
        snapTimer = setTimeout(() => {
          vIndex = canonical;
          applyTransform(vIndex, false);
        }, animate === false ? 0 : 660);
      }
    }

    function syncDesktopVisibility() {
      containerEl.classList.toggle("is-hidden", window.innerWidth < 768);
    }

    function startAutoPlay() {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        if (!isHovered && !isDragging && window.innerWidth >= 768) {
          goTo(vIndex + 1, true);
        }
      }, 3000);
    }

    const onEnter = () => {
      isHovered = true;
      titleBox.classList.add("playhead");
    };
    const onLeave = () => {
      isHovered = false;
      titleBox.classList.remove("playhead");
    };
    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      isDragging = true;
      startX = e.clientX;
      dragDelta = 0;
      viewport.classList.add("is-dragging");
    };
    const onMove = (e) => {
      if (!isDragging) return;
      dragDelta = e.clientX - startX;
      if (Math.abs(dragDelta) > 6) {
        viewport.classList.add("pointer-locked");
      }
      const pct = (dragDelta / (viewport.clientWidth || 1)) * 100;
      track.style.transform = `translate3d(${-vIndex * 100 + pct}%, 0, 0)`;
    };
    const onUp = () => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove("is-dragging");
      if (Math.abs(dragDelta) > 55) {
        goTo(dragDelta < 0 ? vIndex + 1 : vIndex - 1, true);
      } else {
        applyTransform(vIndex, true);
      }
      setTimeout(() => viewport.classList.remove("pointer-locked"), 60);
    };

    viewport.addEventListener("mouseenter", onEnter);
    viewport.addEventListener("mouseleave", onLeave);
    viewport.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", syncDesktopVisibility);

    syncDesktopVisibility();
    goTo(vIndex, false);
    startAutoPlay();

    return {
      destroy() {
        if (timer) clearInterval(timer);
        if (snapTimer) clearTimeout(snapTimer);
        viewport.removeEventListener("mouseenter", onEnter);
        viewport.removeEventListener("mouseleave", onLeave);
        viewport.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("resize", syncDesktopVisibility);
      },
    };
  }

  /* Lazy-load YouTube IFrame Player API only when a YouTube film is opened */
  let ytApiPromise = null;
  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve) => {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === "function") prevReady();
        resolve(window.YT);
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        s.async = true;
        document.head.appendChild(s);
      }
    });
    return ytApiPromise;
  }

  /* ========================================================================
     5. PROJECT VIEW — VIMEO / YOUTUBE THEATRE & WRAP-AROUND FILMSTRIP
     ======================================================================== */
  function mountProjectView(mainEl, page) {
    const isVideo = Boolean(page.vimeo || page.localVideo || page.youtube);
    const backHref = isVideo ? lastFilmBackHash || "#/film" : page.parent || "#/photo";
    mainEl.className = isVideo ? "view-project invert" : "view-project";

    mainEl.innerHTML = `
      <nav><a href="${backHref}" class="close" aria-label="Close"></a></nav>
      <div class="project-stage" id="projectStage"></div>
      ${
        isVideo
          ? `<header class="project-caption">
               <span class="${page.title && page.subtitle ? "uppercase" : ""}">${page.title || ""}</span>
               <span>${page.subtitle || ""}</span>
             </header>`
          : ""
      }
    `;

    const navEl = mainEl.querySelector("nav");
    const stageEl = mainEl.querySelector("#projectStage");
    const captionEl = mainEl.querySelector("header.project-caption");

    function syncHeight() {
      let h = window.innerHeight;
      if (navEl) h -= navEl.offsetHeight;
      if (captionEl) h -= captionEl.offsetHeight;
      stageEl.style.height = Math.max(240, h - 3) + "px";
    }

    const onKeyup = (e) => {
      if (e.key === "Escape" || e.keyCode === 27) {
        window.location.hash = backHref;
      }
    };

    const cleanups = [
      () => window.removeEventListener("keyup", onKeyup),
      () => window.removeEventListener("resize", syncHeight),
    ];

    window.addEventListener("keyup", onKeyup);
    window.addEventListener("resize", syncHeight);
    syncHeight();

    if (isVideo) {
      function renderExternalScreeningStage() {
        const watchUrl = page.externalUrl || `https://www.youtube.com/watch?v=${page.youtube}`;
        stageEl.innerHTML = `
          <div class="player">
            <div class="kwezi-cinema-shell kwezi-external-stage">
              <div class="kwezi-external-bg" style="background-image: url('${page.vimeothumbnail || ""}')"></div>
              <div class="kwezi-external-content">
                <div class="kwezi-external-eyebrow">${page.date ? `${page.date} &middot; ` : ""}${page.duration || "YouTube"}</div>
                <h1 class="kwezi-external-title">${page.title || ""}</h1>
                ${page.subtitle ? `<p class="kwezi-external-sub">${page.subtitle}</p>` : ""}
                <div class="kwezi-external-actions">
                  <a class="kwezi-external-cta" href="${watchUrl}" target="_blank" rel="noopener noreferrer">
                    <svg class="kwezi-external-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/>
                    </svg>
                    <span>Watch on YouTube</span>
                  </a>
                  <a class="kwezi-external-back" href="${backHref}">Back to Documentaries</a>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      if (!page.localVideo && page.youtube && page.youtubeEmbedDisabled) {
        renderExternalScreeningStage();
        return {
          destroy() {
            cleanups.forEach((fn) => fn());
          },
        };
      }

      function formatTime(secs) {
        const s = Math.max(0, Math.floor(secs || 0));
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const r = s % 60;
        if (h > 0) {
          return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
        }
        return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
      }

      const ytOrigin =
        window.location && window.location.origin && window.location.origin !== "null"
          ? `&origin=${encodeURIComponent(window.location.origin)}`
          : "";

      const mediaHtml = page.localVideo
        ? `<video id="kweziNativeVideo" autoplay playsinline preload="metadata" poster="${page.vimeothumbnail || ""}">
             <source src="${page.localVideo}" type="video/mp4">
           </video>`
        : page.youtube
        ? `<iframe
             id="kweziYoutubeFrame"
             src="https://www.youtube.com/embed/${page.youtube}?autoplay=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1${ytOrigin}"
             referrerpolicy="strict-origin-when-cross-origin"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
             allowfullscreen
             title="${page.title} — ${page.subtitle || ""}"
           ></iframe>`
        : `<iframe
             id="kweziVimeoFrame"
             src="https://player.vimeo.com/video/${page.vimeo}?controls=0&autoplay=1&loop=0&outro=nothing&title=0&byline=0&portrait=0&badge=0&vimeo_logo=0&pip=0&speed=0&cc=0&transcript=0&playsinline=1&app_id=122963"
             allow="autoplay; fullscreen; picture-in-picture"
             allowfullscreen
             title="${page.title} — ${page.subtitle || ""}"
           ></iframe>`;

      // Determine next Kwezi film in the active category (for native end-screen navigation)
      const activeCatSlug = lastFilmBackHash.startsWith("#/film/category/")
        ? lastFilmBackHash.slice("#/film/category/".length)
        : "all";
      const catList = store.getFilmsByCategory(activeCatSlug);
      const curIdx = catList.findIndex((f) => f.url === page.url);
      const nextFilm = catList.length > 1 ? catList[(curIdx + 1) % catList.length] : null;

      stageEl.innerHTML = `
        <div class="player">
          <div class="kwezi-cinema-shell is-buffering" id="kweziCinemaShell">
            ${mediaHtml}
            <div class="kwezi-cinema-loader" id="kweziCinemaLoader" aria-hidden="true">
              ${renderKweziLogoSvg("kweziCinemaLoaderRing")}
            </div>
            <div class="kwezi-cinema-hit" id="kweziCinemaHit" aria-label="Toggle playback">
              <span class="kwezi-cinema-center-play" aria-hidden="true"></span>
            </div>
            <div class="kwezi-cinema-endscreen" id="kweziCinemaEndscreen" aria-hidden="true">
              <div class="kwezi-end-title">${page.title || ""}</div>
              ${page.subtitle ? `<div class="kwezi-end-sub">${page.subtitle}</div>` : ""}
              <div class="kwezi-end-actions">
                <button type="button" id="kweziReplayBtn">Replay</button>
                ${nextFilm ? `<a href="${nextFilm.url}" id="kweziNextFilmBtn">Next: ${nextFilm.title}</a>` : ""}
                <a href="${backHref}">Back to Film</a>
              </div>
            </div>
            <div class="kwezi-cinema-controls" id="kweziCinemaControls">
              <div class="kwezi-scrubber" id="kweziScrubber" role="slider" aria-label="Seek timeline" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div class="kwezi-scrubber-rail">
                  <div class="kwezi-scrubber-fill" id="kweziScrubberFill"></div>
                </div>
              </div>
              <div class="kwezi-controls-row">
                <div class="kwezi-controls-left">
                  <button type="button" class="kwezi-ctrl-btn" id="kweziPlayBtn">Pause</button>
                  <span class="kwezi-ctrl-time" id="kweziTimeDisplay">00:00 / ${page.duration || "00:00"}</span>
                </div>
                <div class="kwezi-controls-right">
                  <button type="button" class="kwezi-ctrl-btn" id="kweziMuteBtn">Sound</button>
                  <input type="range" class="kwezi-vol-range" id="kweziVolRange" min="0" max="1" step="0.05" value="1" aria-label="Volume">
                  <button type="button" class="kwezi-ctrl-btn" id="kweziFsBtn">Fullscreen</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      const shell = stageEl.querySelector("#kweziCinemaShell");
      const hit = stageEl.querySelector("#kweziCinemaHit");
      const endScreen = stageEl.querySelector("#kweziCinemaEndscreen");
      const replayBtn = stageEl.querySelector("#kweziReplayBtn");
      const scrubber = stageEl.querySelector("#kweziScrubber");
      const scrubFill = stageEl.querySelector("#kweziScrubberFill");
      const playBtn = stageEl.querySelector("#kweziPlayBtn");
      const timeEl = stageEl.querySelector("#kweziTimeDisplay");
      const muteBtn = stageEl.querySelector("#kweziMuteBtn");
      const volRange = stageEl.querySelector("#kweziVolRange");
      const fsBtn = stageEl.querySelector("#kweziFsBtn");

      let isPaused = false;
      let isEnded = false;
      let isMuted = false;
      let duration = 0;
      let currentTime = 0;
      let hideTimer = null;
      let vimeoPlayer = null;
      let ytPlayer = null;
      let ytTimer = null;
      let destroyed = false;
      const nativeVideo = stageEl.querySelector("#kweziNativeVideo");
      const youtubeFrame = stageEl.querySelector("#kweziYoutubeFrame");

      function setEndedState(ended) {
        isEnded = Boolean(ended);
        shell.classList.toggle("is-ended", isEnded);
        if (endScreen) endScreen.setAttribute("aria-hidden", isEnded ? "false" : "true");
        if (isEnded) {
          syncPlayUi(true);
        }
      }

      function replayVideo() {
        setEndedState(false);
        if (nativeVideo) {
          nativeVideo.currentTime = 0;
          nativeVideo.play().catch(() => {});
        } else if (ytPlayer && typeof ytPlayer.seekTo === "function") {
          ytPlayer.seekTo(0, true);
          ytPlayer.playVideo();
        } else if (vimeoPlayer) {
          vimeoPlayer
            .setCurrentTime(0)
            .then(() => vimeoPlayer.play())
            .catch(() => {});
        }
      }

      function showControlsTemporarily() {
        shell.classList.remove("controls-hidden");
        if (hideTimer) clearTimeout(hideTimer);
        if (!isPaused) {
          hideTimer = setTimeout(() => {
            shell.classList.add("controls-hidden");
          }, 2400);
        }
      }

      function syncPlayUi(paused) {
        isPaused = paused;
        shell.classList.toggle("is-paused", paused);
        playBtn.textContent = paused ? "Play" : "Pause";
        if (paused) {
          shell.classList.remove("controls-hidden");
          if (hideTimer) clearTimeout(hideTimer);
        } else {
          showControlsTemporarily();
        }
      }

      function syncTimeUi(cur, dur) {
        currentTime = cur || 0;
        if (dur && dur > 0) duration = dur;
        const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
        scrubFill.style.width = `${pct}%`;
        scrubber.setAttribute("aria-valuenow", String(Math.round(pct)));
        const durLabel = duration > 0 ? formatTime(duration) : (page.duration || "00:00");
        timeEl.textContent = `${formatTime(currentTime)} / ${durLabel}`;
      }

      function syncMuteUi(muted, vol) {
        isMuted = muted || vol === 0;
        muteBtn.textContent = isMuted ? "Muted" : "Sound";
        if (typeof vol === "number") volRange.value = String(isMuted ? 0 : vol);
      }

      function togglePlay() {
        if (isEnded) {
          replayVideo();
          return;
        }
        if (nativeVideo) {
          if (nativeVideo.paused) nativeVideo.play().catch(() => {});
          else nativeVideo.pause();
        } else if (ytPlayer && typeof ytPlayer.playVideo === "function") {
          if (isPaused) ytPlayer.playVideo();
          else ytPlayer.pauseVideo();
        } else if (vimeoPlayer) {
          if (isPaused) vimeoPlayer.play().catch(() => {});
          else vimeoPlayer.pause().catch(() => {});
        }
      }

      function seekToFraction(frac) {
        const clamped = Math.max(0, Math.min(1, frac));
        if (!duration) return;
        if (clamped < 0.99 && isEnded) setEndedState(false);
        const target = clamped * duration;
        syncTimeUi(target, duration);
        if (nativeVideo) {
          nativeVideo.currentTime = target;
        } else if (ytPlayer && typeof ytPlayer.seekTo === "function") {
          ytPlayer.seekTo(target, true);
        } else if (vimeoPlayer) {
          vimeoPlayer.setCurrentTime(target).catch(() => {});
        }
      }

      function seekBy(deltaSec) {
        if (!duration) return;
        seekToFraction((currentTime + deltaSec) / duration);
      }

      function toggleMute() {
        const nextMuted = !isMuted;
        const nextVol = nextMuted ? 0 : Math.max(0.2, parseFloat(volRange.value) || 1);
        syncMuteUi(nextMuted, nextVol);
        if (nativeVideo) {
          nativeVideo.muted = nextMuted;
          if (!nextMuted) nativeVideo.volume = nextVol;
        } else if (ytPlayer && typeof ytPlayer.mute === "function") {
          if (nextMuted) ytPlayer.mute();
          else {
            ytPlayer.unMute();
            ytPlayer.setVolume(Math.round(nextVol * 100));
          }
        } else if (vimeoPlayer) {
          vimeoPlayer.setMuted(nextMuted).catch(() => {});
          if (!nextMuted) vimeoPlayer.setVolume(nextVol).catch(() => {});
        }
      }

      function setVolume(vol) {
        const v = Math.max(0, Math.min(1, vol));
        syncMuteUi(v === 0, v);
        if (nativeVideo) {
          nativeVideo.muted = v === 0;
          nativeVideo.volume = v;
        } else if (ytPlayer && typeof ytPlayer.setVolume === "function") {
          if (v === 0) ytPlayer.mute();
          else {
            ytPlayer.unMute();
            ytPlayer.setVolume(Math.round(v * 100));
          }
        } else if (vimeoPlayer) {
          vimeoPlayer.setMuted(v === 0).catch(() => {});
          vimeoPlayer.setVolume(v).catch(() => {});
        }
      }

      function toggleFullscreen() {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else if (shell.requestFullscreen) {
          shell.requestFullscreen().catch(() => {});
        }
      }

      let bufferCapTimer = setTimeout(() => {
        if (!destroyed) setBufferingState(false);
      }, 3500);

      function setBufferingState(buffering) {
        if (!buffering && bufferCapTimer) {
          clearTimeout(bufferCapTimer);
          bufferCapTimer = null;
        }
        shell.classList.toggle("is-buffering", Boolean(buffering));
      }

      if (nativeVideo) {
        const fallbackOnMediaError = () => {
          if (destroyed) return;
          setBufferingState(false);
          if (page.youtube && page.youtubeEmbedDisabled) {
            renderExternalScreeningStage();
          }
        };
        const nativeSource = nativeVideo.querySelector("source");
        nativeVideo.addEventListener("error", fallbackOnMediaError, { once: true });
        if (nativeSource) nativeSource.addEventListener("error", fallbackOnMediaError, { once: true });
        nativeVideo.addEventListener("loadstart", () => setBufferingState(true));
        nativeVideo.addEventListener("waiting", () => setBufferingState(true));
        nativeVideo.addEventListener("seeking", () => setBufferingState(true));
        nativeVideo.addEventListener("canplay", () => setBufferingState(false));
        nativeVideo.addEventListener("seeked", () => setBufferingState(false));
        nativeVideo.addEventListener("loadedmetadata", () => syncTimeUi(0, nativeVideo.duration));
        nativeVideo.addEventListener("timeupdate", () => syncTimeUi(nativeVideo.currentTime, nativeVideo.duration));
        nativeVideo.addEventListener("play", () => {
          setBufferingState(false);
          setEndedState(false);
          syncPlayUi(false);
        });
        nativeVideo.addEventListener("playing", () => setBufferingState(false));
        nativeVideo.addEventListener("pause", () => {
          setBufferingState(false);
          syncPlayUi(true);
        });
        nativeVideo.addEventListener("ended", () => {
          setBufferingState(false);
          setEndedState(true);
        });
        nativeVideo.play().catch(() => {
          setBufferingState(false);
          syncPlayUi(true);
        });
      } else if (youtubeFrame) {
        loadYouTubeApi().then((YT) => {
          if (destroyed || !stageEl.contains(youtubeFrame)) return;
          ytPlayer = new YT.Player(youtubeFrame, {
            events: {
              onReady: (ev) => {
                if (destroyed) return;
                setBufferingState(false);
                const dur = ev.target.getDuration ? ev.target.getDuration() : 0;
                if (dur > 0) syncTimeUi(0, dur);
                try {
                  ev.target.playVideo();
                } catch (_) {
                  syncPlayUi(true);
                }
                ytTimer = setInterval(() => {
                  if (destroyed || !ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
                  const cur = ytPlayer.getCurrentTime() || 0;
                  const total = ytPlayer.getDuration ? ytPlayer.getDuration() : duration;
                  syncTimeUi(cur, total);
                  if (!isEnded && total > 2 && cur >= total - 0.5) {
                    ytPlayer.pauseVideo();
                    ytPlayer.seekTo(0, true);
                    setEndedState(true);
                  }
                }, 250);
              },
              onStateChange: (ev) => {
                if (destroyed) return;
                if (ev.data === YT.PlayerState.BUFFERING) {
                  setBufferingState(true);
                } else if (ev.data === YT.PlayerState.PLAYING) {
                  setBufferingState(false);
                  setEndedState(false);
                  syncPlayUi(false);
                } else if (ev.data === YT.PlayerState.PAUSED) {
                  setBufferingState(false);
                  syncPlayUi(true);
                } else if (ev.data === YT.PlayerState.ENDED) {
                  setBufferingState(false);
                  try {
                    ev.target.pauseVideo();
                    ev.target.seekTo(0, true);
                  } catch (_) {}
                  setEndedState(true);
                }
              },
            },
          });
        });
      } else if (window.Vimeo && window.Vimeo.Player) {
        const iframe = stageEl.querySelector("#kweziVimeoFrame");
        vimeoPlayer = new window.Vimeo.Player(iframe);
        vimeoPlayer.getDuration().then((d) => syncTimeUi(0, d)).catch(() => {});
        vimeoPlayer.on("loaded", () => setBufferingState(false));
        vimeoPlayer.on("bufferstart", () => setBufferingState(true));
        vimeoPlayer.on("bufferend", () => setBufferingState(false));
        vimeoPlayer.on("play", () => {
          setBufferingState(false);
          setEndedState(false);
          syncPlayUi(false);
        });
        vimeoPlayer.on("pause", () => {
          setBufferingState(false);
          syncPlayUi(true);
        });
        vimeoPlayer.on("ended", () => {
          setBufferingState(false);
          // Immediately pause and cover with native Kwezi end screen so Vimeo recommendations never show
          vimeoPlayer.pause().catch(() => {});
          vimeoPlayer.setCurrentTime(0).catch(() => {});
          setEndedState(true);
        });
        vimeoPlayer.on("timeupdate", (data) => {
          setBufferingState(false);
          syncTimeUi(data.seconds, data.duration);
          // Proactively intercept 0.35s before end so Vimeo's post-roll recommendation grid never flashes
          if (!isEnded && data.duration > 2 && data.seconds >= data.duration - 0.35) {
            vimeoPlayer.pause().catch(() => {});
            vimeoPlayer.setCurrentTime(0).catch(() => {});
            setEndedState(true);
          }
        });
        vimeoPlayer.on("volumechange", (data) => {
          syncMuteUi(data.muted, data.volume);
        });
        vimeoPlayer.play().catch(() => {
          setBufferingState(false);
          syncPlayUi(true);
        });
      } else {
        setBufferingState(false);
      }

      // Scrubber click & drag
      let scrubbing = false;
      function scrubFromEvent(e) {
        const rect = scrubber.getBoundingClientRect();
        if (!rect.width) return;
        seekToFraction((e.clientX - rect.left) / rect.width);
      }

      const onScrubDown = (e) => {
        e.stopPropagation();
        scrubbing = true;
        scrubFromEvent(e);
      };
      const onScrubMove = (e) => {
        if (!scrubbing) return;
        scrubFromEvent(e);
      };
      const onScrubUp = () => {
        scrubbing = false;
      };

      const onShellMove = () => showControlsTemporarily();
      const onHitClick = () => togglePlay();
      const onHitDblClick = () => toggleFullscreen();
      const onPlayBtnClick = (e) => {
        e.stopPropagation();
        togglePlay();
      };
      const onMuteBtnClick = (e) => {
        e.stopPropagation();
        toggleMute();
      };
      const onVolInput = (e) => {
        e.stopPropagation();
        setVolume(parseFloat(e.target.value));
      };
      const onFsClick = (e) => {
        e.stopPropagation();
        toggleFullscreen();
      };
      const onFsChange = () => {
        fsBtn.textContent = document.fullscreenElement ? "Exit" : "Fullscreen";
      };
      const onPlayerKeydown = (e) => {
        if (e.code === "Space" || e.key === "k" || e.key === "K") {
          e.preventDefault();
          togglePlay();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          seekBy(5);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          seekBy(-5);
        } else if (e.key === "m" || e.key === "M") {
          e.preventDefault();
          toggleMute();
        } else if (e.key === "f" || e.key === "F") {
          e.preventDefault();
          toggleFullscreen();
        }
      };

      const onReplayClick = (e) => {
        e.stopPropagation();
        replayVideo();
      };
      if (replayBtn) replayBtn.addEventListener("click", onReplayClick);
      shell.addEventListener("mousemove", onShellMove);
      hit.addEventListener("click", onHitClick);
      hit.addEventListener("dblclick", onHitDblClick);
      scrubber.addEventListener("pointerdown", onScrubDown);
      window.addEventListener("pointermove", onScrubMove);
      window.addEventListener("pointerup", onScrubUp);
      playBtn.addEventListener("click", onPlayBtnClick);
      muteBtn.addEventListener("click", onMuteBtnClick);
      volRange.addEventListener("input", onVolInput);
      fsBtn.addEventListener("click", onFsClick);
      document.addEventListener("fullscreenchange", onFsChange);
      window.addEventListener("keydown", onPlayerKeydown);

      showControlsTemporarily();

      return {
        destroy() {
          destroyed = true;
          if (hideTimer) clearTimeout(hideTimer);
          if (bufferCapTimer) clearTimeout(bufferCapTimer);
          if (ytTimer) clearInterval(ytTimer);
          if (ytPlayer && typeof ytPlayer.destroy === "function") {
            try {
              ytPlayer.destroy();
            } catch (_) {}
          }
          if (vimeoPlayer && typeof vimeoPlayer.destroy === "function") {
            vimeoPlayer.destroy().catch(() => {});
          }
          cleanups.forEach((fn) => fn());
          if (replayBtn) replayBtn.removeEventListener("click", onReplayClick);
          shell.removeEventListener("mousemove", onShellMove);
          hit.removeEventListener("click", onHitClick);
          hit.removeEventListener("dblclick", onHitDblClick);
          scrubber.removeEventListener("pointerdown", onScrubDown);
          window.removeEventListener("pointermove", onScrubMove);
          window.removeEventListener("pointerup", onScrubUp);
          playBtn.removeEventListener("click", onPlayBtnClick);
          muteBtn.removeEventListener("click", onMuteBtnClick);
          volRange.removeEventListener("input", onVolInput);
          fsBtn.removeEventListener("click", onFsClick);
          document.removeEventListener("fullscreenchange", onFsChange);
          window.removeEventListener("keydown", onPlayerKeydown);
        },
      };
    }

    /* Photo Filmstrip (ProjectItem.vue exact parity) */
    const slides = store.getSlideImages(page);
    const wrapAround = slides.length > 2;
    const padCount = wrapAround ? 2 : 0;

    const rendered = [];
    if (wrapAround) {
      for (let i = slides.length - padCount; i < slides.length; i++) {
        rendered.push({ img: slides[i], logicalIndex: i });
      }
    }
    slides.forEach((img, i) => rendered.push({ img, logicalIndex: i }));
    if (wrapAround) {
      for (let i = 0; i < padCount; i++) {
        rendered.push({ img: slides[i], logicalIndex: i });
      }
    }

    let vIndex = padCount;

    stageEl.innerHTML = `
      <div class="project-filmstrip-viewport">
        <div class="project-filmstrip-track">
          ${rendered
            .map(
              (entry, idx) => `
            <div class="project-slide ${idx === vIndex ? "is-selected" : ""}" data-v="${idx}">
              <div class="project-slide-inner">
                <canvas width="${entry.img.width || 1920}" height="${entry.img.height || 1080}"></canvas>
                <div class="image-container">
                  <img class="is-lazy-pending" data-src="${entry.img.url}" alt="${page.title || ""}" draggable="false">
                </div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    const viewport = stageEl.querySelector(".project-filmstrip-viewport");
    const track = stageEl.querySelector(".project-filmstrip-track");
    const slideEls = Array.from(track.querySelectorAll(".project-slide"));

    function hydrateWindow(center) {
      for (let d = -2; d <= 2; d++) {
        const i = center + d;
        if (i < 0 || i >= slideEls.length) continue;
        const img = slideEls[i].querySelector("img[data-src]");
        if (!img) continue;
        const src = img.getAttribute("data-src");
        img.removeAttribute("data-src");
        const done = () => img.classList.remove("is-lazy-pending");
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
        img.src = src;
        if (img.complete) done();
      }
    }

    function offsetFor(idx) {
      const el = slideEls[idx];
      if (!el) return 0;
      const vpW = viewport.clientWidth || window.innerWidth;
      return vpW / 2 - (el.offsetLeft + el.offsetWidth / 2);
    }

    function setTrack(idx, animate) {
      const x = offsetFor(idx);
      if (animate === false) {
        track.classList.add("no-transition");
        track.style.transform = `translate3d(${x}px, 0, 0)`;
        void track.offsetWidth;
        track.classList.remove("no-transition");
      } else {
        track.style.transform = `translate3d(${x}px, 0, 0)`;
      }
    }

    let snapTimer = null;
    function goTo(nextIdx, animate) {
      if (!slideEls.length) return;
      if (snapTimer) {
        clearTimeout(snapTimer);
        snapTimer = null;
      }
      vIndex = Math.max(0, Math.min(slideEls.length - 1, nextIdx));
      slideEls.forEach((el, i) => el.classList.toggle("is-selected", i === vIndex));
      hydrateWindow(vIndex);
      setTrack(vIndex, animate);

      if (wrapAround && (vIndex < padCount || vIndex >= padCount + slides.length)) {
        const canonical = padCount + rendered[vIndex].logicalIndex;
        snapTimer = setTimeout(() => {
          vIndex = canonical;
          slideEls.forEach((el, i) => el.classList.toggle("is-selected", i === vIndex));
          hydrateWindow(vIndex);
          setTrack(vIndex, false);
        }, animate === false ? 0 : 560);
      }
    }

    let isDown = false;
    let startX = 0;
    let baseX = 0;
    let moved = 0;

    const currentX = () => {
      const m = track.style.transform.match(/translate3d\((-?[\d.]+)px/);
      return m ? parseFloat(m[1]) : 0;
    };

    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      isDown = true;
      startX = e.clientX;
      moved = 0;
      baseX = currentX();
      viewport.classList.add("is-dragging");
    };
    const onMove = (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      moved = Math.abs(dx);
      track.style.transform = `translate3d(${baseX + dx}px, 0, 0)`;
    };
    const onUp = (e) => {
      if (!isDown) return;
      isDown = false;
      viewport.classList.remove("is-dragging");
      const dx = e.clientX - startX;
      if (moved > 45) {
        goTo(dx < 0 ? vIndex + 1 : vIndex - 1, true);
      } else {
        setTrack(vIndex, true);
      }
    };

    slideEls.forEach((el, idx) => {
      el.addEventListener("click", () => {
        if (moved < 8 && idx !== vIndex) goTo(idx, true);
      });
    });

    let wheelLock = false;
    const onWheel = (e) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(d) < 18 || wheelLock) return;
      e.preventDefault();
      wheelLock = true;
      goTo(d > 0 ? vIndex + 1 : vIndex - 1, true);
      setTimeout(() => {
        wheelLock = false;
      }, 360);
    };

    const onKeydown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(vIndex + 1, true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(vIndex - 1, true);
      }
    };

    const onResizeStrip = () => {
      syncHeight();
      setTrack(vIndex, false);
    };

    viewport.addEventListener("pointerdown", onDown);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("keydown", onKeydown);
    window.addEventListener("resize", onResizeStrip);

    requestAnimationFrame(() => goTo(padCount, false));
    setTimeout(() => setTrack(vIndex, false), 150);

    return {
      destroy() {
        if (snapTimer) clearTimeout(snapTimer);
        cleanups.forEach((fn) => fn());
        viewport.removeEventListener("pointerdown", onDown);
        viewport.removeEventListener("wheel", onWheel);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("keydown", onKeydown);
        window.removeEventListener("resize", onResizeStrip);
      },
    };
  }

  /* ========================================================================
     6. LAYOUT SHELL & ROUTER (Layout.vue + Header.vue + router.js)
     ======================================================================== */
  const appEl = document.getElementById("app");
  let activeCleanup = null;

  function syncMinHeight() {
    appEl.style.minHeight = `${window.innerHeight}px`;
  }
  syncMinHeight();
  window.addEventListener("resize", syncMinHeight);

  function renderKweziLogoSvg(pathId) {
    return `
      <svg class="kwezi-logo-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <path id="${pathId}" d="M 60,200 A 140,140 0 1,1 60,200.1" fill="none" />
        </defs>
        <g fill="currentColor" font-family="'Druk Wide Trial', 'Druk Wide Bold', 'Druk Wide', 'Montserrat', sans-serif" font-weight="900" font-size="40" dominant-baseline="central">
          <text letter-spacing="8">
            <textPath href="#${pathId}" startOffset="25%" text-anchor="middle">KWEZI</textPath>
          </text>
          <text letter-spacing="4">
            <textPath href="#${pathId}" startOffset="75%" text-anchor="middle">KREATIV</textPath>
          </text>
        </g>
        <g stroke="currentColor" stroke-width="11" stroke-linecap="butt">
          <g transform="translate(60, 200)">
            <line x1="0" y1="-19" x2="0" y2="19" />
            <line x1="-16.5" y1="-9.5" x2="16.5" y2="9.5" />
            <line x1="-16.5" y1="9.5" x2="16.5" y2="-9.5" />
          </g>
          <g transform="translate(340, 200)">
            <line x1="0" y1="-19" x2="0" y2="19" />
            <line x1="-16.5" y1="-9.5" x2="16.5" y2="9.5" />
            <line x1="-16.5" y1="9.5" x2="16.5" y2="-9.5" />
          </g>
        </g>
      </svg>
    `;
  }

  /* ========================================================================
     ORIGINAL INTERACTIVE LOGO ENGINE (Restored from original initParallaxLogo)
     - Scroll-driven smooth parallax rotation (scrollY * 0.32, 0.12 easing)
       and subtle float parallax (Math.min(scrollY * 0.05, 12))
     - Continuous gentle spin (+1.2deg/frame) while hovered
     - Cursor-tracking 3D magnetic tilt & scale (perspective 600px, rotateX/Y
       at 0.4deg/px, scale 1.08), smoothly resetting on mouseleave
     ======================================================================== */
  let activeLogoCleanup = null;

  function initInteractiveHeaderLogo(headerEl) {
    if (typeof activeLogoCleanup === "function") {
      activeLogoCleanup();
      activeLogoCleanup = null;
    }
    if (!headerEl) return;
    const badgeContainer = headerEl.querySelector(".header-brand-link");
    const badgeSvg = headerEl.querySelector(".kwezi-logo-svg");
    if (!badgeContainer || !badgeSvg) return;

    let targetRotation = (window.pageYOffset || document.documentElement.scrollTop || 0) * 0.32;
    let currentRotation = targetRotation;
    let isHovered = false;
    let rafId = null;

    const onScroll = function () {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      targetRotation = scrollY * 0.32;
      if (!isHovered) {
        const translateY = Math.min(scrollY * 0.05, 12);
        badgeContainer.style.transform = `translateY(${translateY}px)`;
      }
    };

    function animateLogoParallax() {
      if (!isHovered) {
        currentRotation += (targetRotation - currentRotation) * 0.12;
      } else {
        currentRotation += 1.2;
      }
      badgeSvg.style.transform = `rotate(${currentRotation}deg)`;
      rafId = requestAnimationFrame(animateLogoParallax);
    }
    rafId = requestAnimationFrame(animateLogoParallax);

    const onEnter = function () {
      isHovered = true;
    };

    const onMove = function (e) {
      const rect = badgeContainer.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      badgeContainer.style.transform = `perspective(600px) rotateX(${-y * 0.4}deg) rotateY(${x * 0.4}deg) scale(1.08)`;
    };

    const onLeave = function () {
      isHovered = false;
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const translateY = Math.min(scrollY * 0.05, 12);
      badgeContainer.style.transform = `perspective(600px) rotateX(0deg) rotateY(0deg) translateY(${translateY}px) scale(1)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    badgeContainer.addEventListener("mouseenter", onEnter);
    badgeContainer.addEventListener("mousemove", onMove);
    badgeContainer.addEventListener("mouseleave", onLeave);

    activeLogoCleanup = function () {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      badgeContainer.removeEventListener("mouseenter", onEnter);
      badgeContainer.removeEventListener("mousemove", onMove);
      badgeContainer.removeEventListener("mouseleave", onLeave);
    };
  }

  function renderHeader(meta, currentPath, resolved) {
    const inverted = Boolean(meta.invert);
    const sticky = Boolean(meta.sticky);
    const rawCat =
      resolved && resolved.view === "films" ? resolved.category || "all" : null;
    const activeHeaderCat = rawCat === "narrative" ? "documentaries" : rawCat;
    const isAboutActive = currentPath === "/about" || currentPath === "/info";

    const header = document.createElement("header");
    header.className = [
      "site-header",
      inverted ? "inverted" : "",
      sticky ? "sticky" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const categoriesHtml = HEADER_NAV_CATEGORIES.map((c) => {
      const isActive = activeHeaderCat === c.slug;
      return `<a href="${c.href}" data-category="${c.slug}" class="${isActive ? "is-active" : ""}"${isActive ? ' aria-current="page"' : ""}>${c.label}</a>`;
    }).join("");

    header.innerHTML = `
      <div class="header-left">
        <a href="#/" class="header-brand-link" aria-label="Kwezi Kreativ Home">${renderKweziLogoSvg("kweziHeaderRing")}</a>
      </div>
      <nav class="header-categories" aria-label="Portfolio Categories">${categoriesHtml}</nav>
      <div class="header-right">
        <a href="#/about" class="header-info-link${isAboutActive ? " is-active" : ""}"${isAboutActive ? ' aria-current="page"' : ""}>About</a>
      </div>
    `;
    return header;
  }

  function renderFooter() {
    const site = store.getPage("*");
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = site.footer;
    return footer;
  }

  function updateMeta(page, extraTitle) {
    const site = store.getPage("*");
    const title = extraTitle || (page && page.title);
    document.title =
      title && title !== site.title ? `${title} | ${site.title}` : site.title;
  }

  function resolveRoute(path) {
    if (path === "/") {
      return { view: "home", meta: { footer: false, invert: true }, page: store.getPage("/") };
    }
    if (path === "/film") {
      return {
        view: "films",
        category: "all",
        meta: { sticky: true },
        page: store.getPage("/film"),
      };
    }
    if (path.startsWith("/film/category/")) {
      const catSlug = path.slice("/film/category/".length);
      const valid = FILM_CATEGORIES.some((c) => c.slug === catSlug);
      return {
        view: "films",
        category: valid ? catSlug : "all",
        meta: { sticky: true },
        page: store.getPage("/film"),
      };
    }
    if (path.startsWith("/film/") && store.getPage(path)) {
      return {
        view: "project",
        meta: { footer: false, header: false },
        page: store.getPage(path),
      };
    }
    if (path === "/photo") {
      return { view: "photo-archive", meta: {}, page: store.getPage("/photo") };
    }
    const parts = path.split("/").filter(Boolean);
    if (parts[0] === "photo" && parts.length === 2 && store.getPage(path)) {
      return { view: "photos", meta: { sticky: true }, page: store.getPage(path) };
    }
    if (parts[0] === "photo" && parts.length === 3 && store.getPage(path)) {
      return {
        view: "project",
        meta: { footer: false, header: false },
        page: store.getPage(path),
      };
    }
    return {
      view: "default",
      meta: { sticky: true },
      page: store.getPage(path) || store.getPage("/about"),
    };
  }

  /* ========================================================================
     SHARED AMBIENT STARFIELD (NON-HOME VIEWS ONLY)
     - Single shared <canvas> mounted once outside #app (never duplicated)
     - Completely disabled & hidden on Home (#/)
     - Slow multi-directional drift, subtle twinkling & soft distant glow
     - Respects prefers-reduced-motion and pauses on hidden tabs
     ======================================================================== */
  const ambientStarfield = (function () {
    let layerEl = null;
    let canvasEl = null;
    let ctx = null;
    let stars = [];
    let active = false;
    let rafId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastTime = 0;

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : { matches: false };

    function prefersReducedMotion() {
      return Boolean(motionQuery && motionQuery.matches);
    }

    function ensureElements() {
      if (layerEl && canvasEl && ctx) return;
      const existing = document.getElementById("kweziStarfield");
      if (existing) {
        layerEl = existing;
        canvasEl = existing.querySelector("canvas");
      } else {
        layerEl = document.createElement("div");
        layerEl.id = "kweziStarfield";
        layerEl.className = "kwezi-starfield";
        layerEl.setAttribute("aria-hidden", "true");
        layerEl.setAttribute("data-active", "false");

        canvasEl = document.createElement("canvas");
        canvasEl.id = "kweziStarfieldCanvas";
        layerEl.appendChild(canvasEl);

        document.body.insertBefore(layerEl, appEl);
      }
      ctx = canvasEl ? canvasEl.getContext("2d") : null;
    }

    function seedStars() {
      const area = Math.max(width * height, 320 * 568);
      const count = Math.max(34, Math.min(72, Math.round(area / 21000)));
      stars = [];
      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        let tier = "far";
        let radius = 0.55 + Math.random() * 0.45;
        let baseAlpha = 0.18 + Math.random() * 0.22;
        let speed = 0.008 + Math.random() * 0.012;
        let glow = false;
        let tint = "224, 230, 240";

        if (roll > 0.89) {
          tier = "accent";
          radius = 1.45 + Math.random() * 0.65;
          baseAlpha = 0.48 + Math.random() * 0.28;
          speed = 0.02 + Math.random() * 0.018;
          glow = true;
          tint = "245, 245, 248";
        } else if (roll > 0.6) {
          tier = "mid";
          radius = 0.95 + Math.random() * 0.5;
          baseAlpha = 0.3 + Math.random() * 0.24;
          speed = 0.013 + Math.random() * 0.015;
          tint = "238, 240, 245";
        }

        const angle = Math.random() * Math.PI * 2;
        stars.push({
          tier,
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius,
          baseAlpha,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.00055 + Math.random() * 0.00125,
          twinkleAmp: 0.16 + Math.random() * 0.26,
          glow,
          tint,
        });
      }
    }

    function resize() {
      if (!canvasEl || !ctx) return;
      width = window.innerWidth || 1280;
      height = window.innerHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.floor(width * dpr);
      canvasEl.height = Math.floor(height * dpr);
      canvasEl.style.width = `${width}px`;
      canvasEl.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
      if (active) {
        renderFrame(performance.now(), 0);
      }
    }

    function renderFrame(now, dt) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const margin = 12;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (dt > 0) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          if (s.x < -margin) s.x = width + margin;
          else if (s.x > width + margin) s.x = -margin;
          if (s.y < -margin) s.y = height + margin;
          else if (s.y > height + margin) s.y = -margin;
        }

        const twinkle =
          dt > 0
            ? Math.sin(now * s.twinkleSpeed + s.twinklePhase) * s.twinkleAmp
            : 0;
        const alpha = Math.max(0.06, Math.min(0.85, s.baseAlpha + twinkle));

        if (s.glow) {
          const haloRadius = s.radius * 4.4;
          const grad = ctx.createRadialGradient(
            s.x,
            s.y,
            0,
            s.x,
            s.y,
            haloRadius
          );
          grad.addColorStop(0, `rgba(${s.tint}, ${(alpha * 0.36).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${s.tint}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(s.x, s.y, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function tick(now) {
      if (!active || document.hidden || prefersReducedMotion()) {
        stopLoop();
        return;
      }
      const dt = lastTime ? Math.min(now - lastTime, 64) : 16;
      lastTime = now;
      renderFrame(now, dt);
      rafId = requestAnimationFrame(tick);
    }

    function startLoopIfEligible() {
      stopLoop();
      if (!active) return;
      renderFrame(performance.now(), 0);
      if (!document.hidden && !prefersReducedMotion()) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      if (!layerEl) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 160);
    });

    document.addEventListener("visibilitychange", () => {
      if (!active) return;
      if (document.hidden) {
        stopLoop();
      } else {
        startLoopIfEligible();
      }
    });

    if (motionQuery && typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", () => {
        if (!active) return;
        startLoopIfEligible();
      });
    }

    return {
      setActive(shouldRun) {
        ensureElements();
        active = Boolean(shouldRun);
        layerEl.classList.toggle("is-active", active);
        layerEl.setAttribute("data-active", active ? "true" : "false");

        if (!active) {
          stopLoop();
          if (ctx) ctx.clearRect(0, 0, width, height);
          return;
        }

        if (width === 0 || height === 0 || stars.length === 0) {
          resize();
        }
        startLoopIfEligible();
      },
    };
  })();

  function route() {
    if (activeCleanup && typeof activeCleanup.destroy === "function") {
      activeCleanup.destroy();
      activeCleanup = null;
    }

    let hash = window.location.hash;
    if (!hash || hash === "#" || !hash.startsWith("#/")) {
      hash = "#/";
    }
    const path = hash.slice(1);
    const resolved = resolveRoute(path);
    const { view, meta, page } = resolved;

    const isHome = view === "home";
    document.body.classList.toggle("is-home-view", isHome);
    document.body.classList.toggle("is-dark-glass-view", !isHome);
    ambientStarfield.setActive(!isHome);

    if (view === "films") {
      lastFilmBackHash =
        resolved.category && resolved.category !== "all"
          ? `#/film/category/${resolved.category}`
          : "#/film";
    }

    appEl.className = meta.invert ? "inverted" : "";
    appEl.innerHTML = "";
    const activeCatObj =
      view === "films" && resolved.category !== "all"
        ? FILM_CATEGORIES.find((c) => c.slug === resolved.category)
        : null;
    updateMeta(page, activeCatObj ? activeCatObj.label : null);

    if (meta.header !== false) {
      const headerEl = renderHeader(meta, path, resolved);
      appEl.appendChild(headerEl);
      initInteractiveHeaderLogo(headerEl);
    } else if (typeof activeLogoCleanup === "function") {
      activeLogoCleanup();
      activeLogoCleanup = null;
    }

    const mainEl = document.createElement("main");
    appEl.appendChild(mainEl);

    if (view === "home") {
      const thumb = store.getThumbnail(page);
      const bgLayer = document.createElement("div");
      bgLayer.className = "home-bg-reel";
      if (thumb && thumb.url) {
        bgLayer.style.backgroundImage = `url('${thumb.url}')`;
      }

      const mountVimeoBg = () => {
        if (!page.showreelVimeo) return;
        const bgSrc = `https://player.vimeo.com/video/${page.showreelVimeo}?background=1&autoplay=1&loop=1&muted=1&autopause=0&controls=0&title=0&byline=0&portrait=0&badge=0&vimeo_logo=0&app_id=122963`;
        bgLayer.innerHTML = `
          <iframe
            src="${bgSrc}"
            allow="autoplay; fullscreen; picture-in-picture"
            tabindex="-1"
            title="Kwezi Kreativ Showreel Background"
          ></iframe>
        `;
      };

      if (page.localShowreel) {
        bgLayer.innerHTML = `
          <video autoplay muted loop playsinline preload="auto" poster="${thumb ? thumb.url : ""}">
            <source src="${page.localShowreel}" type="video/mp4">
          </video>
        `;
        const videoEl = bgLayer.querySelector("video");
        const sourceEl = bgLayer.querySelector("source");
        if (videoEl) {
          videoEl.muted = true;
          videoEl.addEventListener("error", mountVimeoBg, { once: true });
          const playPromise = videoEl.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {});
          }
        }
        if (sourceEl) {
          sourceEl.addEventListener("error", mountVimeoBg, { once: true });
        }
      } else {
        mountVimeoBg();
      }

      appEl.insertBefore(bgLayer, appEl.firstChild);
      // Clean unobstructed Showreel hero — logo now lives in top-left header
      mainEl.innerHTML = "";
    } else if (view === "films") {
      mainEl.className = "view-films";
      const activeCat = resolved.category || "all";
      const catMeta = FILM_CATEGORIES.find((c) => c.slug === activeCat) || FILM_CATEGORIES[0];
      const items = store.getFilmsByCategory(activeCat);
      const showFeaturedSlider = activeCat === "all";
      const countLabel = `${items.length} ${items.length === 1 ? "Project" : "Projects"}`;

      mainEl.innerHTML = `
        <header class="category-indicator-bar" id="categoryIndicatorBar">
          <h1 class="category-indicator-title" id="categoryIndicatorTitle">${catMeta.label}</h1>
          <span class="category-indicator-count" id="categoryIndicatorCount">${countLabel}</span>
        </header>
        ${showFeaturedSlider ? '<div class="films-slider-container" id="filmsSlider"></div>' : ""}
        <div class="films-grid">
          ${items
            .map((f) => {
              const thumb = store.getThumbnail(f);
              return `
                <div class="entry">
                  <a href="${f.url}">
                    <div class="image video" style="padding-top: 56%; background-image: url('${thumb ? thumb.url : ""}')"></div>
                    <div class="title">
                      <div class="${f.title && f.subtitle ? "uppercase" : ""}">${f.title}</div>
                      <div>${f.subtitle || ""}</div>
                    </div>
                  </a>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
      if (showFeaturedSlider) {
        activeCleanup = mountFilmsSlider(document.getElementById("filmsSlider"), page.featured);
      }
    } else if (view === "photo-archive") {
      mainEl.className = "view-photo-archive";
      const categories = store.getPages(page.pages);
      mainEl.innerHTML = `
        <ul class="photo-archive-pages" id="photoArchiveList">
          ${categories
            .map(
              (cat, i) =>
                `<li><a href="${cat.url}" data-index="${i}">${cat.title}</a></li>`
            )
            .join("")}
        </ul>
        <div class="bg-image photo-archive-bg" id="photoArchiveBg"></div>
      `;
      const list = document.getElementById("photoArchiveList");
      const bg = document.getElementById("photoArchiveBg");
      list.querySelectorAll("a").forEach((a) => {
        a.addEventListener("mouseenter", () => {
          const idx = parseInt(a.getAttribute("data-index"), 10);
          const thumb = store.getThumbnail(categories[idx]);
          if (thumb && thumb.url) {
            bg.style.backgroundImage = `url('${thumb.url}')`;
            bg.classList.add("visible");
            list.classList.add("active");
          }
        });
        a.addEventListener("mouseleave", () => {
          bg.classList.remove("visible");
          list.classList.remove("active");
        });
      });
    } else if (view === "photos") {
      mainEl.className = "view-photos";
      const projects = store.getPages(page.pages);
      mainEl.innerHTML = `
        <div class="masonry-grid" id="photosMasonry">
          ${projects
            .map((proj) => {
              const thumb = store.getThumbnail(proj) || { url: "", ratio: 66 };
              const count = store.getFileCount(proj);
              return `
                <div class="entry">
                  <a href="${proj.url}">
                    <div class="image count" data-count="${count}" style="padding-top: ${thumb.ratio || 66}%; background-image: url('${thumb.url}')"></div>
                    <div class="title">
                      <div class="${proj.title && proj.subtitle ? "uppercase" : ""}">${proj.title}</div>
                      <div>${proj.subtitle || ""}</div>
                    </div>
                  </a>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
      activeCleanup = createMasonry(document.getElementById("photosMasonry"));
    } else if (view === "project") {
      activeCleanup = mountProjectView(mainEl, page);
    } else {
      mainEl.className = "view-default";
      const thumb = store.getThumbnail(page);
      mainEl.innerHTML = `
        <div class="info-bg-scenery" style="background-image: url('${thumb ? thumb.url : ""}')"></div>
        <div class="info-content">${page.text || ""}</div>
      `;
    }

    if (meta.footer !== false) {
      appEl.appendChild(renderFooter());
    }

    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();

  /* Dismiss initial spinning Kwezi Kreativ logo preloader cleanly once fonts/first frame settle */
  (function dismissPreloader() {
    const preloader = document.getElementById("kweziPreloader");
    if (!preloader) return;
    const startTime = performance.now();
    const minDisplayMs = 450;
    const maxDisplayMs = 1800;
    let dismissed = false;

    function hideNow() {
      if (dismissed) return;
      dismissed = true;
      preloader.classList.add("is-hidden");
      setTimeout(() => {
        if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
      }, 500);
    }

    function scheduleHide() {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDisplayMs - elapsed);
      setTimeout(hideNow, remaining);
    }

    const hardCap = setTimeout(hideNow, maxDisplayMs);
    const fontsReady =
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fontsReady.then(() => {
      clearTimeout(hardCap);
      scheduleHide();
    });
  })();
})();
