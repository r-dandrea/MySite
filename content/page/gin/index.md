---
title: Gin collection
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
    photo: https://cdn.shopify.com/s/files/1/0652/6789/2395/files/nordes-gin-the-taste-of-atlantic-spain-0-7l_55419_1_331b44ce-7427-4f76-a618-7487ae48ebf1.webp?v=1773760193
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
  - name: "Engine Pure Organic Gin"
    distillery: "Engine"
    origin: "Alta Langa, Italy"
    type: "London Dry"
    abv: 42
    link: https://www.engine.land/engine
    image: engine.png
    photo: https://cdn.shopify.com/s/files/1/0620/8661/1001/files/GinEngineBiologico.png?v=1758647105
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
  - name: "Hendrick's Gin"
    distillery: "Girvan Distillery"
    origin: "Girvan, Scotland"
    type: "Contemporary"
    abv: 41.4
    link: https://global.hendricksgin.com/hendricks-original/
    image: hendricks.png
    photo: https://cdn.shopify.com/s/files/1/0652/6789/2395/files/hendrick-s-gin_11987_1_2eef1f8b-9099-4c75-8883-81d4cd2cd957.webp?v=1773666431
  - name: "Saigon Baigur Dry Gin"
    distillery: "District 9 Distilling Company"
    origin: "Ho Chi Minh City, Vietnam"
    type: "Contemporary"
    abv: 43
    link: https://saigonbaigur.com/
    image: saigon-baigur.png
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
    photo: https://cdn.shopify.com/s/files/1/0652/6789/2395/files/london-n3-london-dry-gin_12859_1.jpg?v=1773666786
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
  - name: "Gold 999.9"
    distillery: "Paul Devoille"
    origin: "Fougerolles, France"
    type: "Distilled"
    abv: 40
    link: https://gingold999.com/en/gin-gold-999-9/
    image: gold-999-9.png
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
    photo: https://cdn.shopify.com/s/files/1/0652/6789/2395/files/sir-edmond-gin_37714_1_10a9384f-2c77-4bea-acb5-9a1386f64343.webp?v=1773688917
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
  - name: "Akori Gin"
    distillery: "Destilerías Campeny"
    origin: "Barcelona, Spain"
    type: "Contemporary"
    abv: 42
    link: https://theginisin.com/gin-reviews/akori-gin/
    image: akori.png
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
  - name: "Drumshanbo Gunpowder Irish Gin"
    distillery: "The Shed Distillery"
    origin: "Drumshanbo, Ireland"
    type: "Contemporary"
    abv: 43
    link: https://www.thesheddistillery.com/
    image: drumshanbo-gunpowder.png
  - name: "Portofino Dry Gin"
    distillery: "Pudel"
    origin: "Portofino, Italy"
    type: "Contemporary"
    abv: 43
    link: https://www.portofinogin.com/
    image: portofino.png
    photo: https://cdn.shopify.com/s/files/1/0652/6789/2395/files/portofino-dry-gin-0-5l_55254_1_26926a3f-a02f-4b88-a617-2b0fdb9fd3f7.webp?v=1773757803
  - name: "Cubical Ultra Premium London Dry Gin"
    distillery: "Langley Distillery"
    origin: "England"
    type: "London Dry"
    abv: 45
    link: https://www.williams-humbert.com/en/product/cubical-ultra-premium/
    image: cubical.png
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
    photo: https://cdn.shopify.com/s/files/1/0652/6789/2395/files/etsu-pacific-ocean-japanese-gin_42917_1.jpg?v=1773699131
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
    photo: https://cdn.shopify.com/s/files/1/0652/6789/2395/files/ukiyo-japanese-blossom-gin_38307_1.jpg?v=1773691850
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
