/* 菜單資料:所有語言的文字都放在這裡。
   注意:標題列的「菜單」與「馥載難逢 / 袋袋相香」固定為中文,不放在這裡。 */
window.MENU_DATA = {
  langs: [
    { code: 'zh', label: '中文', live: true },
    { code: 'en', label: 'English', live: true },
    { code: 'vi', label: 'Tiếng Việt', live: true },
    { code: 'id', label: 'Bahasa Indonesia', live: true },
    { code: 'tl', label: 'Filipino', live: true }
  ],

  // 每一款的顏色與圖示(各語言共用);順序必須與 text 裡的 dishes 一致
  dishes: [
    { id: 'vn', icon: 'lemon',  band: '#4E7D3A', ring: '#4E7D3A', ink: '#2F5A20', tagBg: '#E3EBDC', tagFg: '#2F5A20' },
    { id: 'id', icon: 'pepper', band: '#E0A21B', ring: '#E0A21B', ink: '#6B4A05', tagBg: '#F6E8C4', tagFg: '#6B4A05' },
    { id: 'ph', icon: 'flame',  band: '#C23B2E', ring: '#C23B2E', ink: '#7A1F16', tagBg: '#F6DAD6', tagFg: '#7A1F16' },
    { id: 'th', icon: 'leaf',   band: '#2B2B2B', ring: '#2B2B2B', ink: '#2B2B2B', tagBg: '#DEDEDE', tagFg: '#2B2B2B' }
  ],

  text: {
    zh: {
      htmlLang: 'zh-Hant',
      about: '介紹', back: '返回菜單', toCard: '回到集點卡',
      allergenLabel: '過敏原:', sep: '、', ariaAbout: '查看', ariaAboutEnd: '介紹',
      note: '風味靈感取自各地調味,不代表道地還原。',
      dishes: [
        { name: '越南風魚露酸甜脆醬', tags: ['魚露', '酸甜'], allergen: ['含魚類（魚露）', '含麩質穀物（裹粉）'],
          intro: '越南魚露（越南語：Nước mắm）是越南料理的靈魂調味料，以小型海魚（多為鯷魚）與海鹽經長時間自然發酵釀造而成的琥珀色液體，它在越南餐桌上的地位如同中式料理的醬油，風味鹹中帶鮮，能為各種食材提供豐富的天然鮮味（Umami）。' },
        { name: '印尼風薑黃參巴香酥醬', tags: ['薑黃', '參巴'], allergen: ['含麩質穀物（裹粉）', '非清真'],
          intro: '印尼薑黃參巴醬（印尼語：Sambal Kunyit 或 Sambal Kuning）是一種以新鮮薑黃與辣椒為基底研磨而成的金黃色香料辣醬，在傳統參巴醬的辛辣基礎上，增添了濃郁的草本香氣與溫潤木質調， 在印尼飲食文化中，參巴醬（Sambal）的種類高達數百種。加入薑黃（Kunyit）的版本在蘇門答臘（如廖內省 Pelalawan-Riau）與部分海島地區特別受歡迎，因為薑黃不僅能賦予醬料亮眼的金黃色澤，還具有極佳的去腥提鮮效果。' },
        { name: '菲律賓蒜香辣酥雞', tags: ['蒜香', '辣'], allergen: ['含麩質穀物（裹粉）', '含甲殼類'],
          intro: '菲式香蕉醬（Banana Ketchup / Banana Sauce）是菲律賓最具代表性的國民調味醬，雖然英文名稱帶有 Ketchup，但傳統配方中其實完全不含番茄，而是以當地盛產的香蕉為基底製成。天然的香蕉醬呈現棕黃色，但為了讓大眾視覺上更習慣，市售產品通常會添加食用色素染成鮮紅色。吃起來帶有明顯的香甜果味與微酸感，市售也常見「甜辣口味（Tamis Anghang）」。' },
        { name: '泰國風香茅南薑酸辣醬', tags: ['香茅', '南薑', '酸辣'], allergen: ['含麩質穀物（裹粉）', '含辣'],
          intro: '香茅（Lemongrass）與南薑（Galangal）是泰國料理最核心的兩大靈魂香料，經常與卡菲爾萊姆葉（Kaffir Lime Leaves）並稱為「泰式香料三巨頭」，共同構築出泰國菜清新、酸香且充滿熱帶氣息的經典風味基底。在泰式烹飪中，這兩者幾乎形影不離，負責去腥解膩並提升湯頭與醬料的香氣層次。' }
      ]
    },
    en: {
      htmlLang: 'en',
      about: 'About', back: 'Back to menu', toCard: 'Back to stamp card',
      allergenLabel: 'Allergens: ', sep: ', ', ariaAbout: 'About ', ariaAboutEnd: '',
      note: 'Flavors are inspired by regional seasonings and are not authentic recreations.',
      dishes: [
        { name: 'Vietnamese-Style Fish Sauce Sweet & Sour Crispy Sauce', tags: ['Fish sauce', 'Sweet & sour'], allergen: ['Contains fish (fish sauce)', 'Contains gluten-containing grains (breading)'],
          intro: 'Vietnamese fish sauce (Vietnamese: Nước mắm) is the soul seasoning of Vietnamese cuisine. It is an amber-colored liquid made by fermenting small sea fish (mostly anchovies) with sea salt naturally over a long period. On the Vietnamese table it holds a place similar to soy sauce in Chinese cooking. Its flavor is salty with a savory depth, adding rich natural umami to all kinds of ingredients.' },
        { name: 'Indonesian-Style Turmeric Sambal Fragrant Crispy Sauce', tags: ['Turmeric', 'Sambal'], allergen: ['Contains gluten-containing grains (breading)', 'Not halal'],
          intro: 'Indonesian turmeric sambal (Indonesian: Sambal Kunyit or Sambal Kuning) is a golden-yellow spice chili paste ground from fresh turmeric and chili peppers. Building on the heat of traditional sambal, it adds a rich herbal aroma and a warm, woody note. In Indonesian food culture there are hundreds of kinds of sambal. The version made with turmeric (Kunyit) is especially popular in Sumatra (such as Pelalawan, Riau) and some island regions, because turmeric not only gives the sauce a vivid golden color but is also very good at neutralizing fishy smells and bringing out freshness.' },
        { name: 'Philippine Garlic Spicy Crispy Chicken', tags: ['Garlic', 'Spicy'], allergen: ['Contains gluten-containing grains (breading)', 'Contains crustaceans'],
          intro: 'Banana ketchup (Banana Sauce) is the most iconic national condiment of the Philippines. Although it is called ketchup, the traditional recipe contains no tomatoes at all; it is made from the bananas that grow abundantly there. Natural banana sauce is brownish-yellow, but commercial products are usually colored bright red with food coloring so that it looks more familiar. It has a distinct fruity sweetness with a slight tang, and a sweet-and-spicy version (Tamis Anghang) is also common.' },
        { name: 'Thai-Style Lemongrass Galangal Hot & Sour Sauce', tags: ['Lemongrass', 'Galangal', 'Hot & sour'], allergen: ['Contains gluten-containing grains (breading)', 'Contains spicy ingredients'],
          intro: 'Lemongrass and galangal are the two core soul spices of Thai cuisine. Together with kaffir lime leaves they are often called the three giants of Thai spices, building the fresh, tangy, tropical flavor foundation of classic Thai food. In Thai cooking, the two are almost inseparable, removing gaminess and greasiness while lifting the aroma layers of soups and sauces.' }
      ]
    },
    vi: {
      htmlLang: 'vi',
      about: 'Giới thiệu', back: 'Quay lại thực đơn', toCard: 'Quay lại thẻ tích điểm',
      allergenLabel: 'Chất gây dị ứng: ', sep: ', ', ariaAbout: 'Xem giới thiệu ', ariaAboutEnd: '',
      note: 'Hương vị lấy cảm hứng từ gia vị các vùng miền, không đại diện cho phiên bản truyền thống nguyên bản.',
      dishes: [
        { name: 'Sốt Nước Mắm Chua Ngọt Giòn Kiểu Việt Nam', tags: ['Nước mắm', 'Chua ngọt'], allergen: ['Chứa cá (nước mắm)', 'Chứa ngũ cốc có gluten (bột chiên)'],
          intro: 'Nước mắm Việt Nam là linh hồn của ẩm thực Việt, là chất lỏng màu hổ phách được ủ chượp tự nhiên trong thời gian dài từ cá biển nhỏ (chủ yếu là cá cơm) và muối biển. Trên bàn ăn của người Việt, nước mắm có vị trí tương đương nước tương trong ẩm thực Hoa, mang vị mặn mà xen lẫn hậu vị ngọt thanh, tạo nên vị umami tự nhiên đậm đà cho mọi món ăn.' },
        { name: 'Sốt Sambal Nghệ Giòn Thơm Kiểu Indonesia', tags: ['Nghệ', 'Sambal'], allergen: ['Chứa ngũ cốc có gluten (bột chiên)', 'Không phải Halal'],
          intro: 'Sốt Sambal nghệ Indonesia (Sambal Kunyit hoặc Sambal Kuning) là loại sốt ớt gia vị màu vàng óng được giã từ nghệ tươi và ớt. Dựa trên nền vị cay nồng của sambal truyền thống, sốt được bổ sung hương thảo mộc đậm đà và nốt hương gỗ ấm áp. Trong văn hóa ẩm thực Indonesia có hàng trăm loại sambal; phiên bản thêm nghệ đặc biệt được ưa chuộng tại Sumatra (như Pelalawan-Riau) và một số vùng hải đảo vì giúp tạo màu đẹp, khử mùi tanh và tôn vị tươi ngon.' },
        { name: 'Gà Giòn Cay Tỏi Kiểu Philippines', tags: ['Tỏi', 'Cay'], allergen: ['Chứa ngũ cốc có gluten (bột chiên)', 'Chứa giáp xác'],
          intro: 'Sốt chuối (Banana Ketchup / Banana Sauce) là loại gia vị quốc dân tiêu biểu nhất của Philippines. Dù tên tiếng Anh có chữ Ketchup, công thức truyền thống hoàn toàn không có cà chua mà được làm từ chuối, loại quả rất dồi dào ở đây. Sốt chuối tự nhiên có màu vàng nâu, nhưng để người dùng thấy quen mắt hơn, sản phẩm bán sẵn thường được thêm phẩm màu thực phẩm cho đỏ tươi. Sốt có vị ngọt trái cây rõ rệt và hơi chua; trên thị trường cũng thường có vị ngọt cay (Tamis Anghang).' },
        { name: 'Sốt Sả Riềng Chua Cay Kiểu Thái Lan', tags: ['Sả', 'Riềng', 'Chua cay'], allergen: ['Chứa ngũ cốc có gluten (bột chiên)', 'Có vị cay'],
          intro: 'Sả (Lemongrass) và riềng (Galangal) là hai loại gia vị cốt lõi tạo nên linh hồn của ẩm thực Thái Lan. Thường được gọi cùng lá chanh kaffir là "bộ ba gia vị Thái", chúng cùng nhau xây dựng nền hương vị tươi mát, chua thơm và đậm chất nhiệt đới. Trong nấu nướng kiểu Thái, hai nguyên liệu này gần như không thể tách rời, giúp khử mùi tanh, giảm ngấy và nâng tầm hương thơm cho nước dùng lẫn nước sốt.' }
      ]
    },
    id: {
      htmlLang: 'id',
      about: 'Tentang', back: 'Kembali ke menu', toCard: 'Kembali ke kartu stempel',
      allergenLabel: 'Alergen: ', sep: ', ', ariaAbout: 'Tentang ', ariaAboutEnd: '',
      note: 'Cita rasa terinspirasi dari bumbu daerah dan bukan representasi autentik asli.',
      dishes: [
        { name: 'Saus Renyah Asam Manis Kecap Ikan ala Vietnam', tags: ['Kecap ikan', 'Asam manis'], allergen: ['Mengandung ikan (kecap ikan)', 'Mengandung biji-bijian bergluten (tepung baluran)'],
          intro: 'Kecap ikan Vietnam (bahasa Vietnam: Nước mắm) adalah bumbu jiwa dalam masakan Vietnam. Cairan berwarna cokelat keemasan ini dibuat dengan memfermentasi ikan laut kecil (kebanyakan ikan teri) bersama garam laut secara alami dalam waktu lama. Di meja makan Vietnam, perannya setara dengan kecap asin dalam masakan Tionghoa, menghadirkan rasa asin yang gurih dan kekayaan umami alami untuk berbagai hidangan.' },
        { name: 'Saus Renyah Harum Sambal Kunyit ala Indonesia', tags: ['Kunyit', 'Sambal'], allergen: ['Mengandung biji-bijian bergluten (tepung baluran)', 'Non-halal'],
          intro: 'Sambal kunyit Indonesia (Sambal Kunyit atau Sambal Kuning) adalah sambal rempah berwarna kuning keemasan yang diulek dari kunyit segar dan cabai. Di atas dasar rasa pedas sambal tradisional, sambal ini menambahkan aroma herbal yang kaya serta sentuhan hangat khas rempah. Dalam budaya kuliner Indonesia terdapat ratusan jenis sambal; versi kunyit sangat populer di Sumatra (seperti Pelalawan, Riau) dan beberapa daerah kepulauan karena mampu memberi warna cerah sekaligus menghilangkan bau amis dan memperkuat rasa gurih.' },
        { name: 'Ayam Renyah Pedas Bawang Putih ala Filipina', tags: ['Bawang putih', 'Pedas'], allergen: ['Mengandung biji-bijian bergluten (tepung baluran)', 'Mengandung krustasea'],
          intro: 'Saus pisang (Banana Ketchup / Banana Sauce) adalah bumbu nasional paling ikonis di Filipina. Meskipun namanya memakai kata Ketchup, resep tradisionalnya sama sekali tidak mengandung tomat, melainkan dibuat dari pisang yang melimpah di sana. Saus pisang alami berwarna cokelat kekuningan, tetapi agar terlihat lebih akrab, produk di pasaran biasanya diberi pewarna makanan sehingga merah cerah. Rasanya manis buah yang jelas dengan sedikit asam, dan varian manis pedas (Tamis Anghang) juga umum dijual.' },
        { name: 'Saus Asam Pedas Serai Lengkuas ala Thailand', tags: ['Serai', 'Lengkuas', 'Asam pedas'], allergen: ['Mengandung biji-bijian bergluten (tepung baluran)', 'Mengandung bahan pedas'],
          intro: 'Serai (Lemongrass) dan lengkuas (Galangal) adalah dua rempah inti yang menjadi jiwa masakan Thailand. Bersama daun jeruk purut (Kaffir Lime Leaves), ketiganya sering disebut sebagai "tiga serangkai rempah Thailand" yang membangun fondasi rasa segar, asam harum, dan tropis. Dalam masakan Thailand, keduanya hampir tak terpisahkan untuk menghilangkan bau amis, mengurangi rasa berminyak, dan memperkaya lapisan aroma kuah maupun saus.' }
      ]
    },
    tl: {
      htmlLang: 'fil',
      about: 'Tungkol dito', back: 'Bumalik sa menu', toCard: 'Bumalik sa stamp card',
      allergenLabel: 'Mga allergen: ', sep: ', ', ariaAbout: 'Tungkol sa ', ariaAboutEnd: '',
      note: 'Ang mga lasa ay hango sa mga pampalasa ng iba’t ibang lugar at hindi eksaktong tradisyonal na bersyon.',
      dishes: [
        { name: 'Matamis-Asim na Malutong na Patis Sauce na Estilong Vietnam', tags: ['Patis', 'Matamis-asim'], allergen: ['May isda (patis)', 'May butil na may gluten (breading)'],
          intro: 'Ang patis ng Vietnam (Vietnamese: Nước mắm) ang kaluluwang pampalasa ng lutuing Vietnamese. Ito ay kulay-ambar na likidong gawa sa maliliit na isdang-dagat (karamihan ay dilis) at asin na natural na binuburo nang matagal. Sa hapag ng mga Vietnamese, kasinghalaga ito ng toyo sa lutuing Tsino. Maalat at malinamnam ito, at nagbibigay ng likas na umami sa iba’t ibang sangkap.' },
        { name: 'Malutong at Mabangong Turmeric Sambal Sauce na Estilong Indonesia', tags: ['Luyang dilaw', 'Sambal'], allergen: ['May butil na may gluten (breading)', 'Hindi halal'],
          intro: 'Ang turmeric sambal ng Indonesia (Sambal Kunyit o Sambal Kuning) ay ginintuang-dilaw na sawsawang may sili, na dinikdik mula sa sariwang luyang dilaw at sili. Bukod sa anghang ng tradisyonal na sambal, may dagdag itong mayamang amoy ng halamang pampalasa. Daan-daan ang uri ng sambal sa Indonesia. Patok ang bersyong may luyang dilaw sa Sumatra (gaya ng Pelalawan, Riau) at sa ilang isla, dahil nagbibigay ito ng matingkad na kulay, nag-aalis ng lansa, at nagpapalinamnam.' },
        { name: 'Maanghang at Malutong na Garlic Chicken na Estilong Pilipinas', tags: ['Bawang', 'Maanghang'], allergen: ['May butil na may gluten (breading)', 'May crustacean (hipon, alimango at iba pa)'],
          intro: 'Ang banana ketchup (Banana Sauce) ang pinakakilalang pambansang sawsawan ng Pilipinas. Bagama’t may salitang Ketchup sa pangalan, walang kamatis ang tradisyonal na resipe; gawa ito sa saging na sagana sa bansa. Kayumangging dilaw ang likas na kulay nito, pero karaniwang nilalagyan ng food coloring ang mga nabibili upang maging matingkad na pula at mas pamilyar sa paningin. Manamis-namis at lasang prutas ito na may kaunting asim, at karaniwan din ang tamis-anghang na bersyon.' },
        { name: 'Maasim-Maanghang na Tanglad at Galangal Sauce na Estilong Thailand', tags: ['Tanglad', 'Galangal', 'Maasim-maanghang'], allergen: ['May butil na may gluten (breading)', 'May maanghang na sangkap'],
          intro: 'Ang tanglad (Lemongrass) at galangal ang dalawang pangunahing pampalasa ng lutuing Thai. Kasama ng dahon ng kaffir lime, madalas silang tawaging “tatlong higante” ng pampalasang Thai, na bumubuo sa sariwa, maasim at tropikal na lasa ng klasikong pagkaing Thai. Halos hindi mapaghiwalay ang dalawa sa pagluluto: nag-aalis sila ng lansa at umay, at nagpapabango sa sabaw at sarsa.' }
      ]
    }
  }
};
