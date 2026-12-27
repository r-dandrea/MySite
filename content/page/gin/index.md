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
#    origin: Place, Country  # the country, after the last comma, sets the colour and the filter
#    type: London Dry
#    abv: 43
#    link: https://example.com
#    image: photo.png        # a file in this folder
#    notes: Anything worth remembering.
#
# Without an image a bottle is drawn. Best photo: a .png or .webp with a transparent background,
# cropped close to the bottle. A .jpg on white works too, but takes on the colour of the tile.
# New country? Add it to the list at the top of layouts/page/gin.html, or its tile stays grey.
gins:
  - name: "Nordés Atlantic Galician Gin"
    distillery: "Atlantic Galician Spirits"
    origin: "Galicia, Spain"
    type: "Contemporary"
    abv: 40
    link: https://www.ginventory.co/en/gins/nordes-atlantic-galician-gin
    image: nordes.png
  - name: "Ungava Canadian Premium Gin"
    distillery: "Domaine Pinnacle"
    origin: "Quebec, Canada"
    type: "Contemporary"
    abv: 43.1
    link: https://www.ginventory.co/en/gins/ungava-canadian-premium-gin
    image: ungava.png
  - name: "Pink 47 London Dry Gin"
    distillery: "Old St. Andrews"
    origin: "United Kingdom"
    type: "London Dry"
    abv: 47
    link: https://www.ginventory.co/en/gins/pink-47-london-dry-gin
    image: pink-47.png
  - name: "Engine Pure Organic Gin"
    distillery: "Engine"
    origin: "Alta Langa, Italy"
    type: "London Dry"
    abv: 42
    link: https://www.ginventory.co/en/gins/engine-pure-organic-gin
    image: engine.png
  - name: "Gin Boccadasse"
    distillery: "Gin Boccadasse"
    origin: "Genoa, Italy"
    type: "Distilled"
    abv: 41
    link: https://ginboccadasse.com/il-gin/
  - name: "Falster Gin Pure Pot Still"
    distillery: "Falster Destilleri"
    origin: "Falster, Denmark"
    type: "London Dry"
    abv: 42
    link: https://falsterdestilleri.dk/vare/falster-gin/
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
    link: https://www.ginventory.co/en/gins/sipsmith-lemon-drizzle-gin
    image: sipsmith-lemon-drizzle.png
  - name: "Hendrick's Gin"
    distillery: "Girvan Distillery"
    origin: "Girvan, Scotland"
    type: "Contemporary"
    abv: 41.4
    link: https://www.ginventory.co/en/gins/hendricks-gin
    image: hendricks.png
  - name: "Saigon Baigur Dry Gin"
    distillery: "District 9 Distilling Company"
    origin: "Ho Chi Minh City, Vietnam"
    type: "Contemporary"
    abv: 43
    link: https://www.ginventory.co/en/gins/saigon-baigur-premium-dry-gin
    image: saigon-baigur.png
  - name: "Amalfi Lemon Gin"
  - name: "ADAMUS Organic Dry Gin"
    origin: "Portugal"
    type: "Contemporary"
  - name: "Drumshanbo Gunpowder Irish Gin Bruno Vanzan Special Edition"
    distillery: "The Shed Distillery"
    origin: "Drumshanbo, Ireland"
    type: "Contemporary"
    abv: 43
    link: https://www.irishtimes.com/business/2025/03/13/shed-distillery-adds-italian-twist-to-new-variety-of-drumshanbo-gunpowder-irish-gin/
  - name: "Santa Ana Gin"
    distillery: "Santa Ana"
    origin: "Philippines"
    type: "Contemporary"
    abv: 42.3
    link: https://www.ginventory.co/en/gins/santa-ana-gin
    image: santa-ana.png
  - name: "No.3 London Dry Gin"
    distillery: "Berry Bros. & Rudd"
    origin: "London, England"
    type: "London Dry"
    abv: 46
    link: https://www.ginventory.co/en/gins/no-3-number-3
    image: no-3.png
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
    link: https://www.ginventory.co/en/gins/mombasa-club-gin
    image: mombasa-club.png
  - name: "Gold 999.9"
    distillery: "Paul Devoille"
    origin: "Fougerolles, France"
    type: "Distilled"
    abv: 40
    link: https://www.ginventory.co/en/gins/gold-999-9
    image: gold-999-9.png
  - name: "Holywatergin"
    distillery: "Holywatergin"
    origin: "Milan, Italy"
    type: "Contemporary"
    abv: 42.5
    link: https://www.enotecapirovano.com/en/gin/6648-gin-50-cl-holywatergin.html
  - name: "Whitley Neill Rhubarb & Ginger Gin"
    distillery: "The Sovereign Distillery"
    origin: "England"
    type: "Flavoured"
    abv: 43
    link: https://www.ginventory.co/en/gins/whitley-neill-rhubarb-ginger-gin
    image: whitley-neill-rhubarb-ginger.png
  - name: "Gin Mare Capri Mediterranean Gin"
    distillery: "Global Premium Brands"
    origin: "Spain"
    type: "Contemporary"
    abv: 42.7
    link: https://www.ginventory.co/en/gins/gin-mare-capri-10th-anniversary-limited-edition
    image: gin-mare-capri.png
  - name: "Tanqueray No. Ten"
    distillery: "Cameronbridge Distillery"
    origin: "Cameronbridge, Scotland"
    type: "Distilled"
    abv: 47.3
    link: https://www.ginventory.co/en/gins/tanqueray-no-ten
  - name: "Tarantola Gin"
    distillery: "Amaro Salento"
    origin: "Salento, Italy"
    type: "Contemporary"
    link: https://www.amarosalento.it/tarantola-gin-sapore-pizzicato/
  - name: "BOCA Handcrafted Blue Gin"
    distillery: "Boca Spirits"
    origin: "Piedmont, Italy"
    type: "Contemporary"
    link: https://bocaspirits.com/en
  - name: "Sir Edmond Gin"
    distillery: "Herman Jansen"
    origin: "Schiedam, Netherlands"
    type: "Flavoured"
    abv: 40
    link: https://www.ginventory.co/en/gins/sir-edmond-gin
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
    link: https://sipsmith.com/
    image: sipsmith-zesty-orange.png
  - name: "RIVO Foraged Gin"
    distillery: "RIVO"
    origin: "Lake Como, Italy"
    type: "Distilled"
    abv: 43
    link: https://www.ginventory.co/en/gins/rivo-foraged-gin
    image: rivo.png
  - name: "Republic of Fremantle Aromatic Gin"
    distillery: "Republic of Fremantle"
    origin: "Fremantle, Australia"
    type: "Contemporary"
    abv: 42
    link: https://www.liquorbarons.com.au/catalogue/republic-of-fremantle-aromatic-gin/
    image: republic-of-fremantle-aromatic.png
  - name: "Akori Gin"
    distillery: "Destilerías Campeny"
    origin: "Barcelona, Spain"
    type: "Contemporary"
    image: akori.png
  - name: "Sürest Cactus Gin"
    distillery: "Bernardo's"
    origin: "Lanzarote, Spain"
    type: "Flavoured"
    abv: 39
    link: https://www.bernardos.org/products/gins
  - name: "Loop Gin Lime and Ginger"
    distillery: "Loop"
    type: "Flavoured"
    image: loop-lime-ginger.png
  - name: "Aviation American Gin"
    distillery: "Aviation"
    origin: "Portland, United States"
    type: "Contemporary"
    link: https://aviationgin.com/
    image: aviation.png
  - name: "Drumshanbo Gunpowder Irish Gin"
    distillery: "The Shed Distillery"
    origin: "Drumshanbo, Ireland"
    type: "Contemporary"
    abv: 43
    link: https://www.ginventory.co/en/gins/drumshanbo-gunpowder-irish-gin
    image: drumshanbo-gunpowder.png
  - name: "Portofino Dry Gin"
    distillery: "Pudel"
    origin: "Portofino, Italy"
    type: "Contemporary"
    abv: 43
    link: https://www.ginventory.co/en/gins/portofino-dry-gin
    image: portofino.png
  - name: "Cubical Ultra Premium London Dry Gin"
    distillery: "Langley Distillery"
    origin: "England"
    type: "London Dry"
    abv: 45
    link: https://www.ginventory.co/en/gins/cubical-ultra-premium-london-dry-gin-also-known-as-botanic-ultra-premium-london-dry-gin
    image: cubical.png
  - name: "Glacier Blue Gin"
    distillery: "Glacier Spirits"
    origin: "Reykjavik, Iceland"
    type: "Contemporary"
    abv: 42.3
    link: https://glacierspirits.myshopify.com/products/glacier-blue-gin
  - name: "East Indies Bali Pomelo Pink Gin"
    distillery: "Spice Islands Distilling Co."
    origin: "Bali, Indonesia"
    type: "Flavoured"
    abv: 40
    link: https://www.ginventory.co/en/gins/east-indies-bali-pomelo-pink-gin
  - name: "Hendrick's Sunspell Gin"
    distillery: "Girvan Distillery"
    origin: "Girvan, Scotland"
    type: "Contemporary"
    link: https://www.hendricksgin.com/
  - name: "ETSU Pacific Ocean Water"
    distillery: "Asahikawa Distillery"
    origin: "Hokkaido, Japan"
    type: "Contemporary"
    abv: 45
    link: https://www.ginventory.co/en/gins/etsu-pacific-ocean-water-gin
    image: etsu-pacific-ocean-water.png
  - name: "Sông Cái Dry Gin"
    distillery: "Sông Cái Distillery"
    origin: "Vietnam"
    type: "Contemporary"
    abv: 45
    link: https://www.ginventory.co/en/gins/song-cai-viet-nam-dry-gin
    image: song-cai.png
  - name: "Ukiyo Japanese Blossom Gin"
    distillery: "Ukiyo Spirits"
    origin: "Japan"
    type: "Contemporary"
    abv: 40
    link: https://www.ginventory.co/en/gins/ukiyo-japanese-blossom-gin
    image: ukiyo-blossom.png
  - name: "Tanqueray London Dry Gin"
    distillery: "Cameronbridge Distillery"
    origin: "Cameronbridge, Scotland"
    type: "London Dry"
    abv: 43.1
    link: https://www.ginventory.co/en/gins/tanqueray-dry-gin
  - name: "Gordon's London Dry Gin"
    distillery: "Diageo"
    origin: "United Kingdom"
    type: "London Dry"
    abv: 37.5
    link: https://www.ginventory.co/en/gins/gordons-london-dry-gin
    image: gordons.png
  - name: "Ag Gin"
    distillery: "L. Psenner"
    origin: "Termeno, Italy"
    type: "Distilled"
    abv: 43
    link: https://www.psenner.com/it/shop/gin/ag-gin
  - name: "Gin Botanica Premium Edition"
    distillery: "Aquila Liquori"
    origin: "Kashar, Albania"
    type: "Contemporary"
    abv: 41.3
    link: https://www.balkaniamo.it/prodotto/gin-botanica-premium-edition-413-vol-07l-aquila/
---
