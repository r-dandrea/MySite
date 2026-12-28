---
title: Rob's gin collection
description: The bottles in my collection.
slug: gin
layout: gin
comments: false

# Hidden page: reachable only by typing /gin
# list: never            -> not in menu, sitemap, RSS, search or /page/
# publishResources: false -> only resized photos go online, never the originals
build:
  list: never
  publishResources: false

# HOW TO ADD A GIN
# Copy this block at the end of the list, remove the "#" at the start of each line and fill
# it in. Only "name" is required, delete the lines you don't need.
#
#  - name: Gin name
#    distillery: Who makes it
#    origin: Place, Country  # the country goes last, after a comma: the filter uses it
#    type: London Dry
#    abv: 43
#    link: https://example.com
#    image: photo.png        # a file in this folder
#    photo: https://...      # optional: a larger photo online, used instead of "image" when it is good
#    notes: Anything worth remembering.
#
# Without a photo a plain bottle is drawn. Best photo: a .png or .webp with a transparent
# background, cropped close to the bottle. A photo on plain white works too.
# "photo" is downloaded every time the site is published. It is used only if it is there and has
# a plain white or transparent background; otherwise the page keeps "image".
# New country? Add it to the list at the top of layouts/page/gin.html to have it in the filter.
gins:
  - name: "Nordés Atlantic Galician Gin"
    distillery: "Atlantic Galician Spirits"
    origin: "Galicia, Spain"
    type: "Contemporary"
    abv: 40
    link: https://nordesgin.com/en/discover-nordes-gin/
    image: nordes.png
    photo: https://cdn.shopify.com/s/files/1/0620/8661/1001/files/GinNordes_41476688-ca39-4dc3-a174-addd93754324.png?v=1759422161
  - name: "Ungava Canadian Premium Gin"
    distillery: "Domaine Pinnacle"
    origin: "Quebec, Canada"
    type: "Contemporary"
    abv: 43.1
    link: https://www.ungavagin.com/
    image: ungava.png
  - name: "Pink 47 London Dry Gin"
    distillery: "Old St. Andrews"
    origin: "United Kingdom"
    type: "London Dry"
    abv: 47
    link: https://www.thegeneralwine.co.uk/products/pink-47-london-dry-gin
    image: pink-47.png
    photo: https://cdn.shopify.com/s/files/1/0677/6825/4634/files/a91b58bdbae2b1fb83a66766ebf1d9f58fc476d3fb858293beaacfe784f830cc_ad3ed318-2b4d-4f3e-a069-a94dddb8e491.webp?v=1798166962
  - name: "Engine Pure Organic Gin"
    distillery: "Engine"
    origin: "Alta Langa, Italy"
    type: "London Dry"
    abv: 42
    link: https://www.engine.land/engine
    image: engine.png
    photo: https://cdn.shopify.com/s/files/1/0812/1745/4426/files/Engine_Organic_Gin.webp?v=1738702684
  - name: "Gin Boccadasse"
    distillery: "Gin Boccadasse"
    origin: "Genoa, Italy"
    type: "Distilled"
    abv: 41
    link: https://ginboccadasse.com/il-gin/
    image: boccadasse.png
  - name: "Falster Gin Pure Pot Still"
    distillery: "Falster Destilleri"
    origin: "Falster, Denmark"
    type: "London Dry"
    abv: 42
    link: https://falsterdestilleri.dk/vare/falster-gin/
    image: falster.png
  - name: "Xibal Gin"
    distillery: "Licores de Guatemala"
    origin: "Guatemala"
    type: "Contemporary"
    abv: 45
    link: https://xibalgin.com/xibal-gin/
    image: xibal.png
  - name: "Sipsmith Lemon Drizzle Gin"
    distillery: "Sipsmith"
    origin: "London, England"
    type: "Flavoured"
    abv: 40.4
    link: https://sipsmith.com/product/lemon-drizzle-gin-2/
    image: sipsmith-lemon-drizzle.png
    photo: https://cdn.shopify.com/s/files/1/0630/4959/7173/files/SipsmithLemonDrizzleGin_750Ml.jpg?v=1786560745
  - name: "Hendrick's Gin"
    distillery: "Girvan Distillery"
    origin: "Girvan, Scotland"
    type: "Contemporary"
    abv: 41.4
    link: https://global.hendricksgin.com/hendricks-original/
    image: hendricks.png
    photo: https://cdn.shopify.com/s/files/1/0677/6825/4634/files/10a7aa1569364abb767efba2d8a8903a1720744ded905d250b839f700fae9223_5de6d89c-3a20-4eab-9260-ecebbcb1c1c6.webp?v=1798163106
  - name: "Saigon Baigur Dry Gin"
    distillery: "District 9 Distilling Company"
    origin: "Ho Chi Minh City, Vietnam"
    type: "Contemporary"
    abv: 43
    link: https://saigonbaigur.com/
    image: saigon-baigur.png
    photo: https://cdn.shopify.com/s/files/1/0677/6825/4634/files/be22c8a26871f0fcabaee7bffc2ecae9aca1f0122dc9964767bb694c949f0ebf_419d78a6-bfcf-48ca-a7e1-e0c945beddbf.webp?v=1798168335
  - name: "Furore Gin con Limone"
    distillery: "Maurizio Russo"
    origin: "Cava de' Tirreni, Italy"
    type: "Distilled"
    abv: 40
    link: https://www.mauriziorusso.it/prodotto/furore-gin-lunico-gin-con-limoni-costa-damalfi-igp/
    image: furore.png
    notes: "Made with Amalfi Coast PGI lemons."
  - name: "ADAMUS Organic Dry Gin"
    distillery: "Destilaria Levira"
    origin: "Bairrada, Portugal"
    type: "Contemporary"
    abv: 44.4
    link: https://www.adamusgin.com/
    image: adamus.png
  - name: "Drumshanbo Gunpowder Irish Gin Bruno Vanzan Special Edition"
    distillery: "The Shed Distillery"
    origin: "Drumshanbo, Ireland"
    type: "Contemporary"
    abv: 43
    link: https://www.thesheddistillery.com/our-creations/drumshanbo-gunpowder-irish-gin-italian-fig-laurel-edition/
    image: drumshanbo-fig-laurel.png
  - name: "Santa Ana Gin"
    distillery: "Santa Ana"
    origin: "Philippines"
    type: "Contemporary"
    abv: 42.3
    link: https://santaanagin.com/
    image: santa-ana.png
  - name: "No.3 London Dry Gin"
    distillery: "Berry Bros. & Rudd"
    origin: "London, England"
    type: "London Dry"
    abv: 46
    link: https://no3gin.com/
    image: no-3.png
    photo: https://cdn.shopify.com/s/files/1/0620/8661/1001/files/GinN._3LondonDry.png?v=1728826691
  - name: "Kapriol Monte Pelmo Dry Citrus"
    distillery: "Distilleria dell'Alpe"
    origin: "Alpago, Italy"
    type: "Distilled"
    abv: 41.7
    link: https://distilleriadellalpe.it/kapriol-gin/
    image: kapriol-monte-pelmo.png
  - name: "Mombasa Club Gin"
    distillery: "Thames Distillers"
    origin: "London, England"
    type: "London Dry"
    abv: 41.5
    link: https://www.theginguild.com/ginopedia/gin-brands/mombasa-club-dry-gin/
    image: mombasa-club.png
    photo: https://cdn.shopify.com/s/files/1/0677/6825/4634/files/fb5bdf3aa2235f97234896d95fca31c506aaf95e69226bf48bf191cee070731a_0b3dcc54-34d3-4144-9ffb-4dc85489de50.webp?v=1797994369
  - name: "Gold 999.9"
    distillery: "Paul Devoille"
    origin: "Fougerolles, France"
    type: "Distilled"
    abv: 40
    link: https://gingold999.com/en/gin-gold-999-9/
    image: gold-999-9.png
    photo: https://cdn.shopify.com/s/files/1/0538/2268/5356/files/Gin-Gold-999.9-Cl.70-bottle-of-italy-min.jpg?v=1713367814
  - name: "Holywatergin"
    distillery: "Holywatergin"
    origin: "Milan, Italy"
    type: "Contemporary"
    abv: 42.5
    link: https://www.holywatergin.com/en/prodotto/gin/
    image: holywatergin.png
  - name: "Whitley Neill Rhubarb & Ginger Gin"
    distillery: "The Sovereign Distillery"
    origin: "England"
    type: "Flavoured"
    abv: 43
    link: https://whitleyneill.com/gin/
    image: whitley-neill-rhubarb-ginger.png
    photo: https://cdn.shopify.com/s/files/1/0812/1745/4426/files/Whitley_Neil_Rhubarb_Ginger_Gin.webp?v=1789484246
  - name: "Gin Mare Capri Mediterranean Gin"
    distillery: "Global Premium Brands"
    origin: "Spain"
    type: "Contemporary"
    abv: 42.7
    link: https://www.ginmare.com/product/
    image: gin-mare-capri.png
    photo: https://cdn.shopify.com/s/files/1/0677/6825/4634/files/e7d49823e24b4e34541270696e3758fa124057231b6075cded0545056784cafd_4d8993ad-99be-4d81-88d4-df23798df8bb.webp?v=1798162264
  - name: "Tanqueray No. Ten"
    distillery: "Cameronbridge Distillery"
    origin: "Cameronbridge, Scotland"
    type: "Distilled"
    abv: 47.3
    link: https://www.diageo.com/en/our-brands/gin/tanqueray
    image: tanqueray-ten.png
  - name: "Tarantola Gin"
    distillery: "Amaro Salento"
    origin: "Salento, Italy"
    type: "Contemporary"
    abv: 41.5
    link: https://www.amarosalento.it/tarantola-gin-sapore-pizzicato/
    image: tarantola.png
  - name: "BOCA Handcrafted Blue Gin"
    distillery: "Boca Spirits"
    origin: "Piedmont, Italy"
    type: "Contemporary"
    abv: 40
    link: https://bocaspirits.com/collections/i-nostri-prodotti/products/boca-confezione-normale
    image: boca.png
  - name: "Sir Edmond Gin"
    distillery: "Herman Jansen"
    origin: "Schiedam, Netherlands"
    type: "Flavoured"
    abv: 40
    link: https://www.siredmondgin.com/
    image: sir-edmond.png
  - name: "Glacier Gin"
    distillery: "Glacier Spirits"
    origin: "Reykjavik, Iceland"
    type: "Contemporary"
    abv: 40
    link: https://glaciergin.is/products/glacier-gin
    image: glacier.png
  - name: "Sipsmith Zesty Orange Gin"
    distillery: "Sipsmith"
    origin: "London, England"
    type: "Flavoured"
    link: https://sipsmith.com/product/zesty-orange-gin/
    image: sipsmith-zesty-orange.png
  - name: "RIVO Foraged Gin"
    distillery: "RIVO"
    origin: "Lake Como, Italy"
    type: "Distilled"
    abv: 43
    image: rivo.png
  - name: "Republic of Fremantle Aromatic Gin"
    distillery: "Republic of Fremantle"
    origin: "Fremantle, Australia"
    type: "Contemporary"
    abv: 42
    link: https://republicoffremantle.com/products/aromatic-gin
    image: republic-of-fremantle-aromatic.png
    photo: https://cdn.shopify.com/s/files/1/0485/3340/5852/files/Website_Tiles_Square13.jpg?v=1765514019
  - name: "Akori Gin"
    distillery: "Destilerías Campeny"
    origin: "Barcelona, Spain"
    type: "Contemporary"
    abv: 42
    link: https://theginisin.com/gin-reviews/akori-gin/
    image: akori.png
    photo: https://cdn.shopify.com/s/files/1/0812/1745/4426/files/Akori_Gin.webp?v=1758642229
  - name: "Cactus Gin"
    distillery: "Opificio Cattaneo"
    origin: "Mariano Comense, Italy"
    type: "Contemporary"
    abv: 40
    link: https://opificiocattaneo.com/#cactus
    image: cactus-gin.png
    notes: "Lime, fig and chilli."
  - name: "Loop Gin Lime and Ginger"
    distillery: "Loop Mission"
    origin: "Montreal, Canada"
    type: "Flavoured"
    abv: 40.3
    link: https://www.vinsdandurand.com/en/spirits-brands/loop-mission
    image: loop-lime-ginger.png
  - name: "Aviation American Gin"
    distillery: "Aviation"
    origin: "Portland, United States"
    type: "Contemporary"
    abv: 42
    link: https://www.aviationgin.com/
    image: aviation.png
    photo: https://cdn.shopify.com/s/files/1/0677/6825/4634/files/3a97df0b55ef56ae0abb5c678998f5668f29e2cf2fe47ca747e8e9e61326f1b5_844492d3-c2f6-4578-b18f-604764b7400d.webp?v=1798157932
  - name: "Drumshanbo Gunpowder Irish Gin"
    distillery: "The Shed Distillery"
    origin: "Drumshanbo, Ireland"
    type: "Contemporary"
    abv: 43
    link: https://www.thesheddistillery.com/
    image: drumshanbo-gunpowder.png
    photo: https://cdn.shopify.com/s/files/1/0677/6825/4634/files/d743fa5ab0a7f7dd3f3422a472c09f22f5c96b0e55e5719c12c7f0e7a672a84f_151ba574-e880-455e-ae1f-1d65aadaa7f4.webp?v=1798161147
  - name: "Portofino Dry Gin"
    distillery: "Pudel"
    origin: "Portofino, Italy"
    type: "Contemporary"
    abv: 43
    link: https://www.portofinogin.com/
    image: portofino.png
    photo: https://cdn.shopify.com/s/files/1/0677/6825/4634/files/80373fa65eaa1c1a6105c71bdd91b4718ff9a71fb0b7a2f4a87d2f084c73e1ba_70bb9866-00b7-4325-9dbf-7aa075148a7f.webp?v=1798167251
  - name: "Cubical Ultra Premium London Dry Gin"
    distillery: "Langley Distillery"
    origin: "England"
    type: "London Dry"
    abv: 45
    link: https://www.williams-humbert.com/en/product/cubical-ultra-premium/
    image: cubical.png
    photo: https://cdn.shopify.com/s/files/1/0677/6825/4634/files/01905e6f24464883e47daacc15736c8e84715f78bc5562abda5d4df944942fc7_27492edb-98bb-4531-92c8-6c42330c1f0a.webp?v=1798160494
  - name: "Glacier Blue Gin"
    distillery: "Glacier Spirits"
    origin: "Reykjavik, Iceland"
    type: "Contemporary"
    abv: 42.3
    link: https://www.glaciergin.is/products/glacier-blue-gin
    image: glacier-blue.png
  - name: "East Indies Bali Pomelo Pink Gin"
    distillery: "Spice Islands Distilling Co."
    origin: "Bali, Indonesia"
    type: "Flavoured"
    abv: 40
    link: https://eastindiesgin.com/
    image: east-indies-pomelo-pink.png
  - name: "Hendrick's Sunspell Gin"
    distillery: "Girvan Distillery"
    origin: "Girvan, Scotland"
    type: "Contemporary"
    abv: 43.4
    link: https://www.theginguild.com/ginopedia/gin-brands/hendricks-sunspell-gin/
    image: hendricks-sunspell.png
  - name: "ETSU Pacific Ocean Water"
    distillery: "Asahikawa Distillery"
    origin: "Hokkaido, Japan"
    type: "Contemporary"
    abv: 43
    link: https://www.bbcspirits.com/gb/gin/654-etsu-pacific-ocean-water.html
    image: etsu-pacific-ocean-water.png
    photo: https://cdn.shopify.com/s/files/1/0620/8661/1001/files/GINETSUPacific.png?v=1700084622
  - name: "Sông Cái Dry Gin"
    distillery: "Sông Cái Distillery"
    origin: "Vietnam"
    type: "Contemporary"
    abv: 45
    link: https://www.songcaidistillery.com/song-cai-viet-nam-dry-gin
    image: song-cai.png
  - name: "Ukiyo Japanese Blossom Gin"
    distillery: "Ukiyo Spirits"
    origin: "Japan"
    type: "Contemporary"
    abv: 40
    link: https://ukiyospirits.com/products/ukiyo-blossom-gin
    image: ukiyo-blossom.png
    photo: https://cdn.shopify.com/s/files/1/0967/3736/2250/files/ukiyo-blossom-gin-5060434133151-21436501819554_cc503762-9397-493b-9f62-fc5d6f8b7413.jpg?v=1788424690
  - name: "Tanqueray London Dry Gin"
    distillery: "Cameronbridge Distillery"
    origin: "Cameronbridge, Scotland"
    type: "London Dry"
    abv: 43.1
    link: https://www.diageo.com/en/our-brands/gin/tanqueray
    image: tanqueray-london-dry.png
  - name: "Gordon's London Dry Gin"
    distillery: "Diageo"
    origin: "United Kingdom"
    type: "London Dry"
    abv: 37.5
    link: https://www.diageo.com/en/our-brands/gin/gordons
    image: gordons.png
    photo: https://cdn.shopify.com/s/files/1/0620/8661/1001/files/GinGordon_s.png?v=1759422640
  - name: "Ag Gin"
    distillery: "L. Psenner"
    origin: "Termeno, Italy"
    type: "Distilled"
    abv: 43
    link: https://www.psenner.com/it/shop/gin/ag-gin
    image: ag-gin.png
  - name: "Gin Botanica Premium Edition"
    distillery: "Aquila Liquori"
    origin: "Kashar, Albania"
    type: "Contemporary"
    abv: 41.3
    link: https://www.balkaniamo.it/prodotto/gin-botanica-premium-edition-413-vol-07l-aquila/
    image: botanica.png
---
