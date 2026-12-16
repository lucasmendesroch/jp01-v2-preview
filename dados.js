/* ============================================================
   DADOS DO SITE JP01 — edite aqui para atualizar o site.
   - AVENTURAS: posts recentes do Instagram (mais novo primeiro).
     Para adicionar: copie um bloco, troque data/tipo/titulo/
     texto/img/url e coloque a foto otimizada em images/.
   - ACERVO: fotos do slideshow da galeria (src + selo + alt).
   ============================================================ */
const AVENTURAS = [
  {
    "data": "19 nov 2026",
    "tipo": "Foto",
    "titulo": "Missão em família, modo Vice City",
    "texto": "A família entrou no jogo: proteger os seus e viver grandes aventuras, com o JP01 pronto para a próxima fase.",
    "img": "images/jp01-lucas.webp",
    "alt": "Lucas com o JP01",
    "w": 1600,
    "h": 1064,
    "url": "https://www.instagram.com/p/Df7Z9BoRfe_/"
  },
  {
    "data": "18 set 2026",
    "tipo": "Foto",
    "titulo": "Trânsito vira tempo junto",
    "texto": "No meio do caos, o JP01 vira um pequeno mundo para a família curtir o caminho, mesmo quando o caminho não anda.",
    "img": "images/jp01-origem-2020.webp",
    "alt": "Família no jeep vermelho, o início",
    "w": 1600,
    "h": 777,
    "url": "https://www.instagram.com/p/DdchYf7uy0q/"
  },
  {
    "data": "21 jun 2026",
    "tipo": "Carrossel",
    "titulo": "Dia de encontro de carros",
    "texto": "Carro preparado, tanque cheio e estrada: o JP01 saiu para mais um encontro e fez o que sabe fazer.",
    "img": "images/jp01-shopping.webp",
    "alt": "Matheus e Nayra com o JP01 no shopping",
    "w": 1200,
    "h": 1200,
    "url": "https://www.instagram.com/p/DZ3qkEBDkU0/"
  },
  {
    "data": "11 jun 2026",
    "tipo": "Reel",
    "titulo": "Mais um TJ conhecido em BH",
    "texto": "O JP01 encontrou o TJ do amigo Otávio e a lista de TJs conhecidos em Belo Horizonte aumentou.",
    "img": "images/20220514_154515.webp",
    "alt": "JP01 em 2022",
    "w": 1400,
    "h": 680,
    "url": "https://www.instagram.com/reel/DZeDTZFO5EW/"
  },
  {
    "data": "20 abr 2026",
    "tipo": "Carrossel",
    "titulo": "Trilha, poeira e família junto",
    "texto": "Domingo de viver aquilo que o JP01 nasceu para fazer: sair do asfalto e voltar com história para contar.",
    "img": "images/jp01-trilha.webp",
    "alt": "JP01 na trilha",
    "w": 1600,
    "h": 1064,
    "url": "https://www.instagram.com/p/DXXVBu8ETa5/"
  },
  {
    "data": "27 abr 2026",
    "tipo": "Reel",
    "titulo": "Saiu da trilha levando um pedaço dela",
    "texto": "Barro, terreno de verdade e tração nas quatro rodas: o JP01 entrou na trilha e saiu decorado por ela.",
    "img": "images/20230805_171021.webp",
    "alt": "JP01 ao pôr do sol depois da trilha",
    "w": 662,
    "h": 1400,
    "url": "https://www.instagram.com/reel/DXpbS3vkTDZ/"
  }
];

const ACERVO = [
  {
    "src": "images/hero.webp",
    "badge": "JP · 01",
    "alt": "JP01 — Jp · 01",
    "w": 1440,
    "h": 1440
  },
  {
    "src": "images/20201010_150806.webp",
    "badge": "ORIGIN · 2020",
    "alt": "JP01 — Origin · 2020",
    "w": 1400,
    "h": 681
  },
  {
    "src": "images/jp01-origem-2020.webp",
    "badge": "FAMÍLIA · 2020",
    "alt": "JP01 — Família · 2020",
    "w": 1600,
    "h": 777
  },
  {
    "src": "images/20201014_105511.webp",
    "badge": "TRILHA · 2020",
    "alt": "JP01 — Trilha · 2020",
    "w": 1399,
    "h": 1400
  },
  {
    "src": "images/20210116_085759.webp",
    "badge": "CAMPO · 2021",
    "alt": "JP01 — Campo · 2021",
    "w": 1400,
    "h": 680
  },
  {
    "src": "images/20210116_141555.webp",
    "badge": "CAMPO · 2021",
    "alt": "JP01 — Campo · 2021",
    "w": 1400,
    "h": 680
  },
  {
    "src": "images/20210626_130822.webp",
    "badge": "ESTRADA · 2021",
    "alt": "JP01 — Estrada · 2021",
    "w": 1400,
    "h": 680
  },
  {
    "src": "images/20220514_154515.webp",
    "badge": "JP01 · 2022",
    "alt": "JP01 — Jp01 · 2022",
    "w": 1400,
    "h": 680
  },
  {
    "src": "images/20221016_170432.webp",
    "badge": "PARK UNIT",
    "alt": "JP01 — Park Unit",
    "w": 1400,
    "h": 680
  },
  {
    "src": "images/20221016_170433.webp",
    "badge": "PARK UNIT",
    "alt": "JP01 — Park Unit",
    "w": 1400,
    "h": 680
  },
  {
    "src": "images/20230401_200049.webp",
    "badge": "NOTURNA · 2023",
    "alt": "JP01 — Noturna · 2023",
    "w": 1400,
    "h": 663
  },
  {
    "src": "images/20230714_144512.webp",
    "badge": "VERÃO · 2023",
    "alt": "JP01 — Verão · 2023",
    "w": 662,
    "h": 1400
  },
  {
    "src": "images/20230805_075622.webp",
    "badge": "FIELD OPS",
    "alt": "JP01 — Field Ops",
    "w": 662,
    "h": 1400
  },
  {
    "src": "images/20230805_085515.webp",
    "badge": "TRILHA · 2023",
    "alt": "JP01 — Trilha · 2023",
    "w": 662,
    "h": 1400
  },
  {
    "src": "images/20230805_171021.webp",
    "badge": "SUNSET · 2023",
    "alt": "JP01 — Sunset · 2023",
    "w": 662,
    "h": 1400
  },
  {
    "src": "images/20230827_151814.webp",
    "badge": "EVENTO · 2023",
    "alt": "JP01 — Evento · 2023",
    "w": 1400,
    "h": 1398
  },
  {
    "src": "images/20230828_210739.webp",
    "badge": "NOTURNA · 2023",
    "alt": "JP01 — Noturna · 2023",
    "w": 1400,
    "h": 1398
  },
  {
    "src": "images/20230916_162513.webp",
    "badge": "EXPOSIÇÃO",
    "alt": "JP01 — Exposição",
    "w": 664,
    "h": 1400
  },
  {
    "src": "images/jp01-por-do-sol.webp",
    "badge": "SUNSET RUN",
    "alt": "JP01 — Sunset Run",
    "w": 1600,
    "h": 758
  },
  {
    "src": "images/20240309_124033.webp",
    "badge": "MARÇO · 2024",
    "alt": "JP01 — Março · 2024",
    "w": 664,
    "h": 1400
  },
  {
    "src": "images/20250417_133822.webp",
    "badge": "ABRIL · 2025",
    "alt": "JP01 — Abril · 2025",
    "w": 787,
    "h": 1400
  },
  {
    "src": "images/20250427_132402.webp",
    "badge": "ABRIL · 2025",
    "alt": "JP01 — Abril · 2025",
    "w": 787,
    "h": 1400
  },
  {
    "src": "images/jp01-shopping.webp",
    "badge": "LEGACY · 2024",
    "alt": "JP01 — Legacy · 2024",
    "w": 1200,
    "h": 1200
  },
  {
    "src": "images/jp01-frontal-noturno.webp",
    "badge": "FRONTAL · NOITE",
    "alt": "JP01 — Frontal · Noite",
    "w": 1600,
    "h": 1064
  },
  {
    "src": "images/jp01-lucas.webp",
    "badge": "CREW",
    "alt": "JP01 — Crew",
    "w": 1600,
    "h": 1064
  },
  {
    "src": "images/dsc_0095.webp",
    "badge": "DETAIL",
    "alt": "JP01 — Detail",
    "w": 931,
    "h": 1400
  },
  {
    "src": "images/jp01-trilha.webp",
    "badge": "FIELD OPS",
    "alt": "JP01 — Field Ops",
    "w": 1600,
    "h": 1064
  },
  {
    "src": "images/img-20201009-wa0012.webp",
    "badge": "ORIGIN · 2020",
    "alt": "JP01 — Origin · 2020",
    "w": 1280,
    "h": 960
  },
  {
    "src": "images/img-20210615-wa0044.webp",
    "badge": "AVENTURA · 2021",
    "alt": "JP01 — Aventura · 2021",
    "w": 1280,
    "h": 960
  },
  {
    "src": "images/img-20210616-wa0013.webp",
    "badge": "AVENTURA · 2021",
    "alt": "JP01 — Aventura · 2021",
    "w": 1280,
    "h": 960
  },
  {
    "src": "images/img_20210509_135841_669.webp",
    "badge": "MAIO · 2021",
    "alt": "JP01 — Maio · 2021",
    "w": 787,
    "h": 1400
  },
  {
    "src": "images/img_20220612_005616_722.webp",
    "badge": "JUNHO · 2022",
    "alt": "JP01 — Junho · 2022",
    "w": 900,
    "h": 900
  },
  {
    "src": "images/img_20220815_162628_385.webp",
    "badge": "AGOSTO · 2022",
    "alt": "JP01 — Agosto · 2022",
    "w": 1080,
    "h": 1080
  },
  {
    "src": "images/img_20240401_190946_111.webp",
    "badge": "ABRIL · 2024",
    "alt": "JP01 — Abril · 2024",
    "w": 1400,
    "h": 1400
  },
  {
    "src": "images/img_20240630_190000_524.webp",
    "badge": "JUNHO · 2024",
    "alt": "JP01 — Junho · 2024",
    "w": 1400,
    "h": 1400
  }
];
