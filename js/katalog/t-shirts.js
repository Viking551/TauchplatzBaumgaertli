/* Katalog: t-shirts */
const KATALOG=[];
KATALOG.push(
{"id":"zshirt","name":"Zugersee Tauchplatz-Shirt","n":49.9,"ab":false,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#2c2c30","f":["alpha",0.055,0.04,0.13,0.17],"arm":"ZUGERSEE","b":["map",0.23,0.405,0,0.092],"z":["logo",0.052,0.332]},"u":"5bar-zugersee-tauchplatz-shirt-mit-swisstopo-daten"},
{"id":"retro","name":"Retro Diver Shirt Unisex","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#0a7a9e","f":["retro",0.36,0.33,0,0.13],"z":"logob"},"u":"5bar-retro-diver-shirt-2"},
{"id":"retrom","name":"Taucher-Shirt Vintage Herren","n":49.9,"ab":false,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#f7f7f5","f":["retro",0.37,0.34,0,0.113],"z":"logob"},"u":"5bar-retro-diver-shirt-1"},
{"id":"bubble","name":"Bubble Diver Damen-Shirt","n":49.9,"ab":false,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#f7f7f5","f":["bubble",0.48,0.54,0,0],"z":"logob"},"u":"bubble-diver-damen-t-shirt"},
{"id":"d12bio","name":"D12 Bio-Shirt Oversized","n":55,"ab":false,"tab":"shirt","slot":"oben","s":{"k":"otee","c":"#1c1c20","f":["d12s",0.06,0.109,0.13,0.16],"z":["logo",0.1,0.29]},"u":"d12-bio-shirt-tauchen-oversized-gestickt-5bar"},
{"id":"d12f","name":"D12 Shirt Damen/Unisex","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#e0b0d6","f":["d12b",0.09,0.163,0.13,0.14],"z":"logob"},"u":"5bar-d12-shirt-1"},
{"id":"dsw","name":"Dive Switzerland Shirt","n":49.9,"ab":false,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#1c1c20","f":["dsw",0.426,0.45,0,0.045],"z":"logo"},"u":"dive-switzerland-shirt"},
{"id":"estd","name":"5bar Diving ESTD 2024","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#1c1c20","f":["estd",0.39,0.274,0,0.102],"z":"logo"},"u":"5bar-estd-2024-shirt-1"},
{"id":"maske","name":"Taucher-Shirt Maske","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#1c1c20","f":["maske",0.144,0.245,0,0.093],"z":"logo"},"u":"5bar-diver-t-shirt"},
{"id":"simple","name":"simply 5bar Shirt","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#0a7a9e","f":["logob",0.095,0.095,0.13,0.18],"b":["logob",0.35,0.35,0,0.13],"z":0},"u":"simple-5bar"},
{"id":"hechtt","name":"Hecht Shirt Unisex","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#0a7a9e","f":["hechtg",0.307,0.105,0,0.15],"z":"logog"},"u":"5bar-hecht-unisex-t-shirt"},
{"id":"hechtt2","name":"Hecht Shirt Damen","n":49.9,"ab":false,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#f7f7f5","f":["hechtg",0.307,0.105,0,0.15],"z":"logog"},"u":"5bar-hecht-unisex-t-shirt-copy"},
{"id":"lowpm","name":"Low-Poly Hecht Shirt Herren","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#f7f7f5","f":["polyd",0.37,0.16,0,0.175],"z":"logob"},"u":"5bar-synthwave-diver-shirt"},
{"id":"lowpf","name":"Low-Poly Hecht Shirt Damen","n":49.9,"ab":false,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#0a7a9e","f":["polyd",0.37,0.16,0,0.175],"z":"logob"},"u":"5bar-synthwave-diver-shirt-1"},
{"id":"nard","name":"Narcosis Shirt Herren dunkel","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#33453a","f":["narcw",0.34,0.095,0,0.18],"z":"logo"},"u":"5bar-unisex-nitrogen-narcosis-t-shirt-dunkel"},
{"id":"narh","name":"Narcosis Shirt Herren hell","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#7fd8b4","f":["narcb",0.34,0.105,0,0.18],"z":"logob"},"u":"5bar-unisex-nitrogen-narcosis-t-shirt-hell"},
{"id":"narfd","name":"Narcosis Shirt Damen dunkel","n":39.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#2e2e32","f":["narcw",0.33,0.092,0,0.18],"z":"logo"},"u":"5bar-unisex-nitrogen-narcosis™-t-shirt-dunkel-copy"},
{"id":"narfh","name":"Narcosis Shirt Damen hell","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#7fd8b4","f":["narcb",0.33,0.102,0,0.18],"z":"logob"},"u":"5bar-unisex-nitrogen-narcosis™-t-shirt-hell-copy"},
{"id":"coldm","name":"#coldwaterdiving Herren","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#f7f7f5","f":["cold",0.45,0.206,0,0.13],"z":"logob"},"u":"coldwaterdiving"},
{"id":"coldf","name":"#coldwaterdiving Damen","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#f7f7f5","f":["cold",0.44,0.201,0,0.14],"z":"logob"},"u":"coldwaterdiving-1"},
{"id":"color","name":"Colorful Diver Damen","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#0a7a9e","f":["color",0.314,0.423,0,0.082],"z":"logob"},"u":"5bar-colorful-diver"},
{"id":"energy","name":"DIVE Energy Loading","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#f7f7f5","f":["dive",0.35,0.141,0,0.161],"z":"logob"},"u":"5bar-unisex-shirt-energy-loading"},
{"id":"mermaid","name":"Ocean Magic Mermaid","n":49.9,"ab":true,"tab":"shirt","slot":"oben","s":{"k":"tee","c":"#f7f7f5","f":["mermaid",0.26,0.4,0,0.015],"z":"logob"},"u":"5bar-ocean-magic-mermaid-rising-from-the-corals"},
{"id":"polo","name":"Hecht Poloshirt Herren","n":55,"ab":false,"tab":"shirt","slot":"oben","s":{"k":"polo","c":"#26323e","f":["pike",0.085,0.026,0.13,0.16],"z":0},"u":"5bar-hecht-premium-pique-poloshirt"}
);
