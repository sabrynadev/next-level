export const platforms = [
  { id: 'playstation', name: 'PlayStation', short: 'PS', art: 'gear-05', className: 'ps', detail: 'Jogos, consoles e mais' },
  { id: 'xbox', name: 'Xbox', short: 'Xbox', art: 'gear-06', className: 'xbox', detail: 'Jogos, consoles e mais' },
  { id: 'nintendo', name: 'Nintendo', short: 'Switch', art: 'gear-07', className: 'switch', detail: 'Jogos, consoles e mais' },
  { id: 'pc', name: 'PC Gaming', short: 'PC', art: 'gear-08', className: 'pc', detail: 'Jogos e periféricos' },
]

export const categories = { jogos: 'Jogos', consoles: 'Consoles', acessorios: 'Acessórios' }

const games = [
  ['elden-ring', 'Elden Ring', 'playstation', 'PS5', 19990, 29990, 8, 'art-01', 'RPG de ação', 'Explore as Terras Intermédias, descubra masmorras e desenvolva seu próprio estilo de combate em uma fantasia de mundo aberto.', 'destaque'],
  ['god-of-war-ragnarok', 'God of War Ragnarök', 'playstation', 'PS5', 24990, 34990, 7, 'art-02', 'Ação e aventura', 'Acompanhe Kratos e Atreus por cenários da mitologia nórdica enquanto os Nove Reinos se aproximam do Ragnarök.', 'destaque'],
  ['red-dead-redemption-2', 'Red Dead Redemption 2', 'playstation', 'PS4', 14990, 24990, 10, 'art-03', 'Mundo aberto', 'Viaje pela fronteira americana com Arthur Morgan em uma aventura de mundo aberto ambientada no fim do Velho Oeste.', 'destaque'],
  ['cyberpunk-2077', 'Cyberpunk 2077', 'pc', 'PC', 19990, null, 9, 'art-04', 'RPG de ação', 'Desenvolva seu personagem e explore as ruas de Night City, uma metrópole futurista dominada por corporações.', 'destaque'],
  ['marvels-spider-man-2', "Marvel’s Spider-Man 2", 'playstation', 'PS5', 29990, 34990, 5, 'art-05', 'Ação e aventura', 'Alterne entre Peter Parker e Miles Morales para atravessar Nova York e enfrentar uma ameaça simbionte.', 'vitrine'],
  ['zelda-tears-of-the-kingdom', 'The Legend of Zelda: Tears of the Kingdom', 'nintendo', 'Switch', 32990, 39990, 6, 'art-06', 'Aventura', 'Explore a superfície, o céu e as profundezas de Hyrule. Combine objetos e habilidades para criar suas próprias soluções.', 'vitrine'],
  ['hogwarts-legacy', 'Hogwarts Legacy', 'xbox', 'Xbox Series X', 18990, 29990, 9, 'art-07', 'RPG de ação', 'Frequente aulas, aprenda feitiços e percorra os arredores de Hogwarts em uma aventura ambientada no século XIX.', 'vitrine'],
  ['the-last-of-us-part-i', 'The Last of Us Part I', 'playstation', 'PS5', 27990, null, 3, 'art-08', 'Sobrevivência', 'Viaje com Joel e Ellie por uma sociedade transformada, em uma aventura focada em narrativa e sobrevivência.', 'vitrine'],
  ['forza-horizon-5', 'Forza Horizon 5', 'xbox', 'Xbox Series X|S', 22990, 29990, 9, 'art-09', 'Corrida', 'Descubra desertos, cidades e estradas mexicanas em um festival de corridas de mundo aberto.'],
  ['minecraft', 'Minecraft', 'pc', 'PC', 9990, null, 12, 'art-10', 'Construção e exploração', 'Construa, explore cavernas e transforme mundos de blocos nos modos Criativo e Sobrevivência.'],
  ['super-mario-odyssey', 'Super Mario Odyssey', 'nintendo', 'Switch', 29990, null, 7, 'art-11', 'Plataforma', 'Viaje por reinos cheios de segredos e use as habilidades de Cappy para resolver desafios.'],
  ['animal-crossing-new-horizons', 'Animal Crossing: New Horizons', 'nintendo', 'Switch', 29990, 34990, 9, 'art-12', 'Simulação', 'Decore sua ilha, colete recursos e conheça novos vizinhos no ritmo das estações.'],
  ['street-fighter-6', 'Street Fighter 6', 'xbox', 'Xbox Series X|S', 18990, 25990, 5, 'art-13', 'Luta', 'Encontre seu lutador, treine movimentos e dispute partidas em diferentes modos de jogo.'],
  ['dirt-5', 'DIRT 5', 'xbox', 'Xbox Series X|S', 8990, 19990, 0, 'art-14', 'Corrida', 'Dispute provas off-road com carros de rali, clima dinâmico e superfícies variadas.'],
  ['ghost-of-tsushima', 'Ghost of Tsushima: Director’s Cut', 'pc', 'PC', 24990, null, 5, 'art-15', 'Ação e aventura', 'Explore a ilha de Tsushima como Jin Sakai e combine combate com técnicas de infiltração.'],
  ['returnal', 'Returnal', 'pc', 'PC', 17990, 24990, 4, 'art-16', 'Ação roguelike', 'Investigue um planeta alienígena com Selene e adapte sua estratégia a cada novo ciclo.'],
]

const gear = [
  ['playstation-5', 'PlayStation 5 Slim', 'playstation', 'PS5', 'consoles', 349990, 389990, 4, 'gear-01', 'Console com leitor', '1 TB', 'Console com SSD de alta velocidade e controle DualSense.'],
  ['xbox-series-x', 'Xbox Series X', 'xbox', 'Xbox Series X', 'consoles', 379990, 419990, 3, 'gear-02', 'Console com leitor', '1 TB', 'Console de sala com SSD e controle sem fio para jogos da família Xbox.'],
  ['nintendo-switch-oled', 'Nintendo Switch OLED', 'nintendo', 'Switch', 'consoles', 219990, 249990, 5, 'gear-03', 'Console híbrido', '64 GB', 'Console híbrido com tela OLED e controles destacáveis para jogar na TV ou em modo portátil.'],
  ['kit-rgb', 'Kit Teclado + Mouse RGB', 'pc', 'PC', 'acessorios', 32990, 42990, 6, 'gear-04', 'Kit de periféricos', 'USB', 'Conjunto de mouse e teclado com iluminação RGB para montar um setup coordenado.'],
  ['dualsense', 'Controle DualSense', 'playstation', 'PS5', 'acessorios', 34990, 42990, 8, 'gear-05', 'Controle sem fio', 'Bluetooth / USB-C', 'Controle sem fio com resposta tátil e gatilhos adaptáveis em jogos compatíveis.'],
  ['xbox-wireless', 'Controle Xbox Wireless', 'xbox', 'Xbox Series X|S', 'acessorios', 33990, null, 8, 'gear-06', 'Controle sem fio', 'Bluetooth / Xbox Wireless', 'Controle com superfície texturizada, direcional híbrido e botão de compartilhamento.'],
  ['joy-con', 'Controle Joy-Con Neon', 'nintendo', 'Switch', 'acessorios', 39990, null, 6, 'gear-07', 'Par de controles', 'Bluetooth', 'Par de controles destacáveis em vermelho e azul para partidas portáteis ou compartilhadas.'],
  ['teclado-pulse', 'Teclado Mecânico Pulse RGB', 'pc', 'PC', 'acessorios', 25990, 32990, 7, 'gear-08', 'Teclado mecânico', 'USB-C', 'Teclado compacto demonstrativo com iluminação e teclas mecânicas.'],
  ['headset-vector', 'Headset Gamer Vector', 'pc', 'PC', 'acessorios', 19990, 25990, 10, 'gear-09', 'Headset', '2,4 GHz / USB-C', 'Headset demonstrativo com almofadas acolchoadas e microfone ajustável.'],
  ['mouse-spectra', 'Mouse Gamer Spectra', 'pc', 'PC', 'acessorios', 12990, null, 11, 'gear-10', 'Mouse óptico', 'USB', 'Mouse demonstrativo leve, com sensibilidade ajustável e iluminação lateral.'],
  ['switch-pro-controller', 'Nintendo Switch Pro Controller', 'nintendo', 'Switch', 'acessorios', 38990, 45990, 4, 'gear-11', 'Controle sem fio', 'Bluetooth / USB-C', 'Controle de formato tradicional para jogar Nintendo Switch na TV ou no modo de mesa.'],
  ['microfone-signal', 'Microfone Gamer Signal', 'pc', 'PC', 'acessorios', 21990, null, 0, 'gear-12', 'Microfone de mesa', 'USB-C', 'Microfone demonstrativo com pedestal para comunicação e criação de conteúdo.'],
]

const image = (art) => '/images/' + art + '.webp'
const galleries = {
  'playstation-5': ['gallery-01'],
  dualsense: ['gallery-02'],
  'nintendo-switch-oled': ['gallery-03'],
  'xbox-series-x': ['gallery-04'],
}

export const products = [
  ...games.map(([id, name, platform, edition, price, oldPrice, stock, art, genre, description, shelf]) => ({
    id, name, platform, edition, price, oldPrice, stock, description, shelf,
    category: 'jogos', image: image(art),
    specs: { Plataforma: edition, Gênero: genre, Edição: 'Padrão' },
  })),
  ...gear.map(([id, name, platform, edition, category, price, oldPrice, stock, art, type, feature, description]) => ({
    id, name, platform, edition, category, price, oldPrice, stock, description,
    image: image(art), gallery: galleries[id]?.map(image),
    specs: { Compatibilidade: edition, Tipo: type, [category === 'consoles' ? 'Armazenamento' : 'Conexão']: feature },
  })),
]

export const productsById = Object.fromEntries(products.map((product) => [product.id, product]))

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const formatPrice = (cents) => currency.format(cents / 100)
export const discount = (product) => product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
export const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLowerCase().trim()
