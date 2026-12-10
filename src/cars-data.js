/* ---------------- AUTO KATALOGS ----------------
   Paaudzes kā Latvijas sludinājumos: marka, modelis ar paaudzi, virsbūve, siluets, cena [jaunākais..vecākais gads ar labu stāvokli],
   ražošanas gadi, līmenis, dzinēji ("nosaukums|cenas reizinātājs"), papildus: g restes stils, o silueta labojumi,
   r retums (1 rets, 2 episks, 3 leģendārs). */
const CAR_ROWS=[
// ===== 1. līmenis: lēti, veci, visur =====
["Lada","2107","sedan","sedanS",600,1100,1995,2008,1,"1.5,1.6",{g:"lada",o:{x1:20,x2:222,roof:27,belt:52,rw:66,dk:52,rx1:84,rx2:146,ws:162,hood:52,wr:13,wb:[60,180],chrome:1,boxy:1,grille:1}}],
["Lada","Niva 4x4","suv","suvS",900,3500,1995,2016,1,"1.7",{g:"niva",o:{x1:44,x2:212,roof:18,belt:46,rw:45,dk:24,rx1:48,rx2:146,ws:166,hood:48,wr:15,wb:[78,176],boxy:1,spare:0}}],
["VW","Golf III","hatch","hatchM",500,1500,1992,1998,1,"1.4,1.6,1.8,1.9 TDI|1.1,1.9 D|.9",{o:{boxy:1,roof:26,ws:164,hood:53}}],
["VW","Golf IV","hatch","hatchM",700,2200,1998,2004,1,"1.4 16v,1.6,1.9 SDI|.95,1.9 TDI|1.12",{o:{cpil:13}}],
["VW","Polo 6N","hatch","hatchS",450,1300,1995,2001,1,"1.0,1.4 16v,1.6,1.9 SDI",{}],
["VW","Passat B5","wagon","wagonL",700,2400,1997,2005,1,"1.6,1.8T|1.05,1.9 TDI|1.12,2.5 TDI|1.08",{}],
["Opel","Astra G","hatch","hatchM",500,1700,1998,2004,1,"1.4,1.6,1.8,1.7 DTI,2.0 DTI",{o:{round:1}}],
["Opel","Vectra B","sedan","sedanS",450,1500,1996,2002,1,"1.6,1.8,2.0 DTI",{}],
["Opel","Corsa C","hatch","hatchS",500,1600,2000,2006,1,"1.0,1.2,1.7 DI",{o:{round:1}}],
["Opel","Zafira A","van","mpv",600,1900,1999,2005,1,"1.6,1.8,2.0 DTI,2.2 DTI",{}],
["Renault","Clio II","hatch","hatchS",500,1600,1998,2005,1,"1.2,1.4,1.5 dCi",{o:{round:1}}],
["Renault","Kangoo I","van","van",600,2200,1998,2008,1,"1.2,1.5 dCi,1.9 D",{}],
["Peugeot","206","hatch","hatchS",400,1700,1998,2009,1,"1.1,1.4,1.4 HDi,1.6",{o:{round:1}}],
["Peugeot","307","hatch","hatchM",700,2100,2001,2008,1,"1.6,1.6 HDi,2.0 HDi",{o:{roof:22,rx2:118,ws:172,hood:55}}],
["Ford","Focus I","wagon","wagonM",500,1800,1998,2004,1,"1.4,1.6,1.8 TDDi,1.8 TDCi",{}],
["Škoda","Fabia I","hatch","hatchS",500,1700,2000,2007,1,"1.2,1.4,1.9 SDI,1.9 TDI",{}],
["Škoda","Octavia I","wagon","wagonM",700,2600,1997,2010,1,"1.6,1.8T,1.9 SDI,1.9 TDI|1.1",{}],
["Audi","80 B4","sedan","sedanS",700,1800,1991,1995,1,"2.0,2.6,1.9 TDI",{o:{boxy:1,chrome:1}}],
["Audi","100 C4","wagon","wagonL",700,2000,1991,1994,1,"2.0,2.3,2.5 TDI|1.1,2.8",{o:{boxy:1}}],
["Nissan","Almera N16","sedan","sedanS",500,1500,2000,2006,1,"1.5,1.8,2.2 dCi",{}],
["Citroën","Berlingo I","van","van",500,1900,1996,2008,1,"1.4,1.6 HDi,1.9 D,2.0 HDi",{}],
["Fiat","Punto II","hatch","hatchS",350,1200,1999,2005,1,"1.2,1.2 16v,1.9 JTD",{o:{round:1}}],
// ===== 2. līmenis =====
["BMW","3. sērija E36","sedan","sedanS",800,2500,1991,1998,2,"316i,318i,320i|1.08,318tds,325tds|1.05",{o:{kink:1,boxy:1}}],
["Mercedes","C klase W202","sedan","sedanS",700,2000,1994,2000,2,"C180,C200,C220 D,C250 TD|1.05",{o:{chrome:1}}],
["Mercedes","E klase W210","sedan","sedanL",900,2800,1996,2002,2,"E200,E220 CDI|1.08,E290 TD,E320|1.1",{o:{round:1}}],
["Volvo","940","wagon","wagonL",700,2000,1991,1998,2,"2.3,2.3 Turbo|1.08,2.4 TD",{o:{boxy:1,tall:1,rw:10,dk:26,rx1:12,ws:174,hood:50}}],
["Volvo","S60 I","sedan","sedanM",900,3000,2001,2009,2,"2.4,2.4T,D5|1.12,2.4D",{o:{round:1}}],
["Toyota","Corolla E12","sedan","sedanS",1100,3200,2002,2007,2,"1.4,1.6 VVT-i,2.0 D-4D",{}],
["Toyota","Avensis T25","wagon","wagonM",1200,3800,2003,2009,2,"1.8,2.0,2.0 D-4D|1.08,2.2 D-4D",{}],
["Mazda","6 GG","sedan","sedanM",1000,3200,2002,2007,2,"1.8,2.0,2.0 CiTD,2.3",{}],
["Mazda","3 BK","hatch","hatchM",1100,3500,2003,2009,2,"1.6,1.6 CiTD,2.0",{}],
["Ford","Mondeo Mk3","wagon","wagonL",800,2600,2001,2007,2,"1.8,2.0,2.0 TDCi,2.2 TDCi",{}],
["Opel","Vectra C","wagon","wagonL",1000,3200,2002,2008,2,"1.8,2.2,1.9 CDTI|1.1,3.0 V6 CDTI",{}],
["Renault","Laguna II","wagon","wagonM",700,2400,2001,2007,2,"1.8,2.0,1.9 dCi,2.2 dCi",{}],
["Renault","Mégane II","hatch","hatchM",900,2800,2002,2008,2,"1.4,1.6,1.5 dCi,1.9 dCi",{o:{rw:30,dk:40,rx1:60}}],
["Citroën","C5 I","wagon","wagonM",700,2200,2001,2007,2,"1.8,2.0,2.0 HDi,2.2 HDi",{o:{round:1}}],
["Mitsubishi","Lancer IX","sedan","sedanS",1000,3000,2003,2007,2,"1.3,1.6,2.0",{}],
["VW","Golf V","hatch","hatchM",1500,4200,2003,2009,2,"1.4,1.6 FSI,1.9 TDI|1.1,2.0 TDI|1.15",{o:{cpil:13}}],
["VW","Bora","sedan","sedanS",800,2400,1999,2005,2,"1.6,1.9 TDI|1.1,2.0",{}],
["Seat","Leon I","hatch","hatchM",800,2400,1999,2005,2,"1.6,1.8T|1.1,1.9 TDI|1.1",{}],
["Hyundai","Getz","hatch","hatchS",800,2400,2002,2011,2,"1.1,1.3,1.5 CRDi",{o:{round:1}}],
// ===== 3. līmenis =====
["Audi","A4 B6","sedan","sedanM",1500,4000,2001,2005,3,"1.8T|1.05,1.9 TDI|1.1,2.5 TDI|1.1,3.0|1.08",{}],
["Audi","A6 C5","wagon","wagonL",1300,3800,1998,2004,3,"1.9 TDI,2.5 TDI|1.1,2.4,2.7T|1.1",{}],
["BMW","3. sērija E46","sedan","sedanM",1500,4500,1998,2005,3,"316i,318i,320d|1.1,330i|1.2,330d|1.22",{o:{kink:1,wb:[56,190]}}],
["Mercedes","C klase W203","sedan","sedanM",1300,4000,2000,2007,3,"C180,C200 CDI,C220 CDI|1.08,C270 CDI|1.1",{o:{round:1}}],
["Volvo","V70 II","wagon","wagonL",1300,4200,2000,2007,3,"2.4,2.4T,D5|1.12,2.5T",{o:{tall:1}}],
["Škoda","Octavia II","wagon","wagonM",1600,5200,2004,2013,3,"1.6,1.4 TSI,1.9 TDI|1.08,2.0 TDI|1.15,1.8 TSI|1.1",{}],
["Honda","Civic VIII","hatch","hatchM",1800,4800,2006,2011,3,"1.4,1.8 i-VTEC,2.2 i-CTDi|1.08",{o:{x1:36,rw:37,dk:46,rx1:82,rx2:130,ws:168,hood:54,spoiler:1}}],
["Honda","Accord VII","sedan","sedanM",1500,4200,2003,2008,3,"2.0,2.4|1.08,2.2 i-CTDi",{}],
["Honda","CR-V II","suv","suvS",1800,4500,2002,2006,3,"2.0,2.2 i-CTDi",{o:{spare:1}}],
["Toyota","RAV4 II","suv","suvS",1800,4200,2000,2005,3,"2.0,2.0 D-4D",{o:{spare:1}}],
["Ford","Focus II","wagon","wagonM",1400,4200,2005,2011,3,"1.6,1.6 TDCi,1.8 TDCi,2.0",{}],
["Ford","Transit Mk6","van","vanL",1200,3500,2000,2006,3,"2.0 TDCi,2.4 TDCi",{}],
["Opel","Astra H","wagon","wagonM",1200,3800,2004,2010,3,"1.4,1.6,1.7 CDTI,1.9 CDTI|1.08",{}],
["Peugeot","407","sedan","sedanM",1200,3800,2004,2010,3,"1.8,2.0,1.6 HDi,2.0 HDi|1.08",{o:{hood:53}}],
["VW","Passat B6","wagon","wagonL",1800,5000,2005,2010,3,"1.9 TDI,2.0 TDI|1.1,1.8 TSI|1.05,2.0 FSI",{}],
["VW","Touran I","van","mpv",1500,4500,2003,2010,3,"1.6,1.9 TDI|1.08,2.0 TDI|1.12",{}],
// ===== 4.–5. līmenis =====
["Audi","A4 B7","sedan","sedanM",2400,5800,2005,2008,4,"1.8T,2.0 TDI|1.08,2.7 TDI|1.1,3.0 TDI quattro|1.2",{}],
["BMW","5. sērija E39","sedan","sedanL",1500,4500,1996,2003,4,"520i,523i,525d|1.08,530d|1.15,540i|1.25",{o:{kink:1}}],
["VW","Caddy III","van","van",1800,6500,2004,2015,4,"1.6 TDI,1.9 TDI,2.0 TDI|1.08",{}],
["Nissan","X-Trail T30","suv","suvM",1800,4800,2001,2007,4,"2.0,2.2 dCi,2.5",{o:{boxy:1}}],
["Mitsubishi","Outlander I","suv","suvS",2000,4800,2003,2006,4,"2.0,2.4",{}],
["Subaru","Legacy IV","wagon","wagonM",1800,5000,2003,2009,4,"2.0,2.5|1.05,3.0 R|1.15,2.0D",{}],
["Subaru","Forester SG","suv","suvS",2000,5500,2002,2008,4,"2.0,2.5 XT|1.15",{o:{x1:30,rw:31,rx1:34,roof:20,belt:46}}],
["Hyundai","i30 FD","hatch","hatchM",2200,5500,2007,2012,4,"1.4,1.6,1.6 CRDi",{}],
["Kia","Ceed I","hatch","hatchM",2000,5200,2006,2012,4,"1.4,1.6,1.6 CRDi|1.05",{}],
["Kia","Sportage II","suv","suvS",2500,6000,2004,2010,4,"2.0,2.0 CRDi",{o:{boxy:1}}],
["Toyota","Corolla E15","sedan","sedanS",2500,5800,2007,2013,4,"1.33,1.6,1.4 D-4D",{}],
["Škoda","Fabia II","hatch","hatchS",1800,4800,2007,2014,4,"1.2,1.4,1.6 TDI",{}],
["Renault","Laguna III","wagon","wagonM",1800,5000,2008,2015,4,"2.0,1.5 dCi,2.0 dCi|1.08",{}],
["Volvo","V50","wagon","wagonM",1700,4800,2004,2012,4,"1.6D,2.0D|1.08,2.4",{}],
["Toyota","RAV4 III","suv","suvS",4000,9500,2006,2012,5,"2.0,2.2 D-4D|1.08",{o:{spare:1}}],
["Nissan","Qashqai J10","suv","suvS",3500,8000,2007,2013,5,"1.6,2.0,1.5 dCi,2.0 dCi|1.08",{o:{x1:30,rw:31,rx1:36,roof:20,belt:46}}],
["Škoda","Superb II","sedan","sedanL",3000,8500,2008,2015,5,"1.8 TSI,1.9 TDI,2.0 TDI|1.1,3.6 V6 4x4|1.15",{}],
["VW","Golf VI","hatch","hatchM",3500,8000,2009,2013,5,"1.2 TSI,1.4 TSI,1.6 TDI,2.0 TDI|1.1",{o:{cpil:13}}],
["Ford","Mondeo Mk4","wagon","wagonL",2800,7000,2007,2014,5,"1.8 TDCi,2.0,2.0 TDCi|1.08,2.2 TDCi",{}],
["Ford","Galaxy II","van","mpv",2500,6500,2006,2015,5,"2.0 TDCi,2.2 TDCi",{o:{x1:16,x2:226,rw:17,rx1:22,wb:[62,186]}}],
["Mercedes","Vito W639","van","vanL",3000,9000,2003,2014,5,"109 CDI,111 CDI,115 CDI|1.05",{o:{x1:16,x2:226,rx2:178,ws:206,wb:[58,188]}}],
// ===== 6.–9. līmenis =====
["Audi","A6 C6","sedan","sedanL",3500,9000,2005,2011,6,"2.0 TDI,2.7 TDI|1.08,3.0 TDI quattro|1.18,3.2 FSI",{}],
["BMW","3. sērija E90","sedan","sedanM",3500,9000,2005,2011,6,"318i,320i,318d,320d|1.1,330d|1.2",{o:{kink:1}}],
["Mercedes","E klase W211","sedan","sedanL",3000,9000,2002,2009,6,"E200 CDI,E220 CDI|1.05,E280 CDI|1.1,E320 CDI|1.12,E500|1.15",{o:{round:1}}],
["VW","Passat B7","wagon","wagonL",4000,9500,2011,2014,6,"1.4 TSI,1.6 TDI,2.0 TDI|1.12,2.0 TDI 4Motion|1.2",{}],
["Opel","Insignia A","sedan","sedanL",3500,9500,2008,2016,6,"1.6,1.8,2.0 CDTI|1.1,2.0 Turbo",{}],
["Mitsubishi","Pajero III","suv","suvM",3000,7000,2000,2006,6,"3.2 DI-D|1.1,3.5 V6",{o:{boxy:1,tall:1,spare:1}}],
["Audi","TT 8N","coupe","coupe",2500,6500,1999,2006,6,"1.8T,1.8T quattro|1.12,3.2 V6|1.2",{o:{round:1,roof:30,rx1:92,rx2:136}}],
["BMW","5. sērija E60","sedan","sedanL",3500,9000,2003,2010,7,"520d,525d|1.05,530d|1.15,535d|1.2,545i",{o:{kink:1}}],
["BMW","X5 E53","suv","suvL",3500,8500,2000,2006,7,"3.0d|1.1,3.0i,4.4i|1.05",{}],
["VW","Touareg I","suv","suvL",4000,10000,2003,2010,7,"2.5 TDI,3.0 TDI|1.12,3.2 V6,V10 TDI|1.2",{}],
["VW","Transporter T5","van","vanL",4000,13000,2003,2015,7,"1.9 TDI,2.0 TDI,2.5 TDI|1.1",{}],
["Volvo","XC90 I","suv","suvL",4000,12000,2003,2014,7,"2.5T,D5|1.12,3.2,4.4 V8|1.05",{o:{tall:1,boxy:1}}],
["Toyota","Avensis T27","wagon","wagonL",5000,12000,2009,2017,7,"1.8,2.0 D-4D,2.2 D-4D|1.08",{}],
["Audi","A4 B8","wagon","wagonL",5000,13000,2008,2015,8,"1.8 TFSI,2.0 TDI|1.1,2.0 TFSI quattro|1.12,3.0 TDI quattro|1.2",{}],
["Mercedes","C klase W204","sedan","sedanM",5000,13000,2007,2014,8,"C180,C200 CDI,C220 CDI|1.08,C250 CDI|1.12",{}],
["Volvo","V70 III","wagon","wagonL",5000,14000,2007,2016,8,"2.0D,D3,D5|1.12,T6|1.15",{o:{tall:1}}],
["VW","Tiguan I","suv","suvS",5000,12000,2008,2016,8,"1.4 TSI,2.0 TDI|1.1,2.0 TSI",{}],
["Toyota","Prius III","hatch","hatchM",5500,11000,2010,2015,8,"1.8 Hybrid",{o:{x1:20,x2:224,roof:24,rw:24,dk:36,rx1:70,rx2:130,ws:176}}],
["Volvo","XC70 II","wagon","wagonL",6000,15000,2007,2016,9,"D4,D5|1.1,3.2 AWD",{o:{tall:1,wr:17}}],
["Mercedes","ML W164","suv","suvL",5000,13000,2005,2011,9,"ML280 CDI,ML320 CDI|1.1,ML350|1.05",{}],
["Audi","Q7 4L","suv","suvL",7000,18000,2006,2015,9,"3.0 TDI|1.1,4.2 TDI|1.18,3.6 FSI",{o:{x1:8,x2:232,roof:18,dk:28,rx1:32}}],
["Mercedes","Sprinter W906","van","vanL",5000,16000,2006,2018,9,"313 CDI,316 CDI|1.08,319 CDI|1.12",{o:{roof:4,tall:1}}],
["Lexus","IS II","sedan","sedanM",5000,11000,2006,2012,9,"IS 220d,IS 250|1.08",{}],
// ===== 10.–15. līmenis =====
["Audi","Q5 8R","suv","suvS",8000,18000,2009,2016,10,"2.0 TDI|1.05,2.0 TFSI,3.0 TDI|1.15",{}],
["Toyota","Land Cruiser 120","suv","suvM",8000,16000,2003,2009,10,"3.0 D-4D|1.1,4.0 V6",{o:{boxy:1,tall:1,spare:1}}],
["Land Rover","Discovery 3","suv","suvL",5000,12000,2004,2009,10,"2.7 TDV6,4.4 V8",{o:{boxy:1,tall:1,roof:12}}],
["VW","Golf VII","hatch","hatchM",8000,16000,2013,2019,10,"1.0 TSI,1.4 TSI,1.6 TDI,2.0 TDI|1.1",{o:{cpil:13}}],
["Volvo","XC60 I","suv","suvS",8000,19000,2008,2017,11,"D4,D5|1.12,T5,T6|1.1",{}],
["Toyota","Camry XV50","sedan","sedanL",9000,17000,2012,2017,11,"2.5,3.5 V6|1.1",{}],
["Audi","A6 C7","sedan","sedanL",9000,22000,2011,2018,12,"2.0 TDI,3.0 TDI quattro|1.18,3.0 TFSI|1.12",{}],
["BMW","X5 E70","suv","suvL",8000,20000,2007,2013,12,"3.0d|1.08,3.0sd|1.15,4.8i,xDrive40d|1.2",{}],
["BMW","X3 F25","suv","suvS",10000,20000,2011,2017,12,"xDrive20d|1.05,xDrive30d|1.15",{}],
["Mercedes","E klase W212","sedan","sedanL",9000,22000,2009,2016,12,"E200 CDI,E220 CDI|1.05,E250 CDI|1.08,E350 CDI|1.15",{}],
["Porsche","Cayenne 955","suv","suvL",6000,15000,2003,2010,12,"3.2 V6,S 4.5|1.1,Turbo|1.3",{}],
["Land Rover","Range Rover Sport I","suv","suvM",7000,20000,2005,2013,12,"2.7 TDV6,3.6 TDV8|1.12,4.2 Supercharged|1.15",{o:{boxy:1}}],
["BMW","5. sērija F10","sedan","sedanL",10000,24000,2010,2016,13,"520d,525d|1.05,530d|1.15,535i|1.1",{o:{kink:1}}],
["Lexus","RX III","suv","suvM",12000,24000,2009,2015,14,"RX 350,RX 450h|1.12",{}],
["Mercedes","S klase W221","sedan","sedanXL",8000,24000,2005,2013,14,"S320 CDI,S350|1.05,S500|1.15,S63 AMG|1.4",{o:{chrome:1}}],
["BMW","7. sērija F01","sedan","sedanXL",10000,26000,2008,2015,15,"730d|1.05,740d|1.1,750i|1.15",{o:{kink:1}}],
["Land Rover","Range Rover L322","suv","suvL",8000,24000,2002,2012,15,"3.0 Td6,3.6 TDV8|1.12,4.4 TDV8|1.18,5.0 SC|1.2",{o:{boxy:1,tall:1}}],
["VW","Passat B8","wagon","wagonL",12000,24000,2015,2021,15,"1.4 TSI,1.6 TDI,2.0 TDI|1.1,2.0 BiTDI|1.2",{}],
// ===== 18.–40. līmenis: salona līmenis =====
["Škoda","Kodiaq","suv","suvM",18000,30000,2017,2022,18,"1.5 TSI,2.0 TDI|1.08,2.0 TDI 4x4|1.12",{o:{boxy:1}}],
["Porsche","Cayenne 958","suv","suvL",20000,45000,2010,2017,20,"3.0 Diesel,S|1.1,GTS|1.18,Turbo|1.3",{}],
["Tesla","Model S","sedan","sedanL",18000,40000,2013,2020,20,"75D,85D|1.05,P90D|1.15,P100D|1.25",{o:{round:1,rx1:90}}],
["Toyota","Land Cruiser 200","suv","suvL",22000,55000,2008,2020,22,"4.5 D-4D|1.08,4.6 V8",{o:{boxy:1,tall:1}}],
["BMW","X5 F15","suv","suvL",25000,45000,2014,2018,22,"xDrive25d,xDrive30d|1.08,xDrive40d|1.12,M50d|1.25",{}],
["BMW","5. sērija G30","sedan","sedanL",25000,45000,2017,2022,23,"520d,530d|1.1,540i|1.12,M550i|1.25",{o:{kink:1}}],
["Mercedes","GLE W166","suv","suvL",30000,48000,2015,2019,24,"GLE 250d,GLE 350d|1.1,GLE 43 AMG|1.2",{}],
["Porsche","Panamera 970","sedan","sedanXL",25000,50000,2009,2016,24,"3.6,Diesel,4S|1.12,Turbo|1.25",{o:{roof:29,rw:30,dk:44,rx1:84,rx2:140,belt:51}}],
["Mercedes","E klase W213","sedan","sedanL",26000,48000,2016,2022,25,"E200d,E220d|1.05,E350d|1.12,E63 AMG|1.4",{}],
["Mercedes","G klase W463","suv","suvM",15000,60000,1990,2015,25,"G300 CDI,G350 CDI|1.1,G500|1.15,G55 AMG|1.3",{g:"gkl",o:{boxy:1,tall:1,spare:1,roof:12,belt:42,hood:46,ws:166}}],
["Porsche","911 997","coupe","coupe",30000,60000,2005,2012,26,"Carrera,Carrera S|1.12,Carrera 4S|1.18,Turbo|1.4",{g:"por",o:{round:1,x1:26,x2:222,rw:28,dk:44,rx1:72,rx2:136,hood:57,wb:[66,180]}}],
["Audi","Q7 4M","suv","suvL",30000,55000,2015,2022,27,"45 TDI,50 TDI|1.1,SQ7|1.35",{}],
["Audi","A6 C8","sedan","sedanL",32000,52000,2018,2023,28,"40 TDI,45 TDI|1.08,50 TDI|1.15,55 TFSI|1.12",{}],
["Bentley","Continental GT","coupe","coupe",25000,50000,2004,2011,30,"W12,W12 Speed|1.2",{o:{x1:14,x2:230,wb:[60,190],chrome:1,round:1}}],
["Land Rover","Range Rover L405","suv","suvL",35000,75000,2013,2021,30,"3.0 TDV6,4.4 SDV8|1.15,5.0 SC|1.2",{}],
["Mercedes","S klase W222","sedan","sedanXL",35000,70000,2013,2020,32,"S350d,S400d|1.08,S560|1.15,S63 AMG|1.4",{o:{chrome:1}}],
["Porsche","911 991","coupe","coupe",55000,95000,2012,2019,34,"Carrera,Carrera S|1.12,GTS|1.2,Turbo S|1.45",{g:"por",o:{round:1,x1:26,x2:222,rw:28,dk:44,rx1:72,rx2:136,hood:57,wb:[66,180]}}],
["Mercedes","G 63 AMG W463","suv","suvM",60000,110000,2012,2018,36,"5.5 V8 Biturbo",{g:"gkl",o:{boxy:1,tall:1,spare:1,roof:12,belt:42,hood:46,ws:166,wr:19}}],
// ===== RETI (r:1): sporta versijas, kas parādās reti =====
["VW","Golf IV GTI","hatch","hatchM",2200,4500,1998,2004,3,"1.8T 25 Jahre|1.15,1.8T|1,V5|.95",{r:1,o:{cpil:13,wr:16}}],
["Škoda","Octavia II RS","hatch","hatchM",4500,9000,2006,2013,4,"2.0 TFSI,2.0 TDI",{r:1,o:{x1:18,x2:226,rw:24,dk:38,rx1:74,rx2:144,ws:176,spoiler:1,wr:16}}],
["Ford","Focus ST Mk2","hatch","hatchM",4000,8500,2005,2010,4,"2.5 T",{r:1,o:{spoiler:1,wr:16}}],
["Honda","Civic Type R FN2","hatch","hatchM",6000,11000,2007,2011,5,"2.0 i-VTEC",{r:1,o:{x1:36,rw:37,dk:46,rx1:82,rx2:130,ws:168,hood:54,spoiler:1,wr:16}}],
["Mazda","MX-5 NB","coupe","coupe",3000,6500,1998,2005,3,"1.6,1.8|1.1",{r:1,o:{x1:40,x2:214,roof:36,rx1:104,rx2:130,round:1,wb:[76,176],wr:14}}],
["Subaru","Impreza WRX GD","sedan","sedanS",4500,9000,2001,2007,5,"2.0 WRX",{r:1,o:{spoiler:1,wr:16}}],
["Audi","S4 B6","sedan","sedanM",5000,10000,2003,2005,6,"4.2 V8 quattro",{r:1,o:{wr:17}}],
["Volvo","V70 R","wagon","wagonL",5000,10000,2003,2007,6,"2.5T AWD",{r:1,o:{tall:1,wr:17}}],
["VW","Passat W8","sedan","sedanM",4000,8000,2001,2004,6,"4.0 W8 4Motion",{r:1}],
["BMW","330Ci E46 M Sport","coupe","coupe",4500,9000,2000,2006,5,"330Ci,330Cd|1.05",{r:1,o:{kink:1,x1:14,x2:228,roof:29,rw:52,rx1:96,rx2:140,wb:[56,190]}}],
["Mercedes","CLK W208","coupe","coupe",2500,6000,1997,2002,4,"CLK 200,CLK 320|1.15,CLK 430|1.25",{r:1,o:{round:1,x1:14,x2:228,wb:[58,188]}}],
["Lada","2106","sedan","sedanS",1400,3200,1976,1990,2,"1.3,1.6",{r:1,g:"lada",o:{x1:22,x2:220,roof:27,belt:52,rw:66,dk:52,rx1:86,rx2:146,ws:162,hood:52,wr:13,wb:[62,178],chrome:1,boxy:1,grille:1}}],
// ===== EPISKI (r:2): leģendas, kuras kolekcionāri medī =====
["BMW","M3 E46","coupe","coupe",18000,32000,2000,2006,8,"3.2 S54",{r:2,o:{kink:1,x1:14,x2:228,roof:29,rw:52,rx1:96,rx2:140,wb:[56,190],wr:17,spoiler:1}}],
["BMW","M5 E39","sedan","sedanL",18000,35000,1998,2003,8,"4.9 V8 S62",{r:2,o:{kink:1,wr:17}}],
["BMW","750iL E38","sedan","sedanXL",6000,14000,1994,2001,6,"5.4 V12",{r:2,o:{kink:1}}],
["BMW","325i E30","sedan","sedanS",6000,14000,1985,1991,5,"2.5 M20",{r:2,o:{boxy:1,kink:1,chrome:1,x1:26,x2:218,wb:[64,180],wr:14}}],
["Mercedes","500 E W124","sedan","sedanL",15000,30000,1990,1995,8,"5.0 V8",{r:2,o:{boxy:1,wr:16}}],
["Mercedes","W123","sedan","sedanL",3000,8000,1976,1985,4,"200,230E,240D,300D|1.1",{r:2,g:"merc",o:{boxy:1,chrome:1,wr:14}}],
["GAZ","24 Volga","sedan","sedanL",2500,6000,1970,1985,3,"2.4",{r:2,g:"volga",o:{boxy:1,chrome:1,grille:1,wr:14,roof:25}}],
["VW","Golf II GTI","hatch","hatchM",4000,9000,1984,1991,4,"1.8 8v,1.8 16v|1.15",{r:2,o:{boxy:1,x1:46,x2:216,rw:46,dk:34,rx1:58,rx2:132,ws:162,wb:[80,176],wr:13}}],
["Toyota","Land Cruiser 80","suv","suvL",10000,22000,1990,1997,8,"4.2 TD,4.5",{r:2,o:{boxy:1,tall:1,spare:1}}],
["Audi","RS4 B5","wagon","wagonM",18000,32000,2000,2001,9,"2.7 Biturbo",{r:2,o:{wr:17}}],
["Mitsubishi","Lancer Evolution VI","sedan","sedanS",20000,40000,1999,2001,9,"2.0 Turbo 4G63",{r:2,o:{spoiler:1,wr:16}}],
["Subaru","Impreza STI GD","sedan","sedanS",12000,22000,2003,2007,8,"2.5 STI",{r:2,o:{spoiler:1,wr:16}}],
// ===== LEĢENDĀRI (r:3): viens uz simtiem sludinājumu =====
["Toyota","Supra A80","coupe","coupe",35000,70000,1993,2002,12,"3.0 2JZ-GTE,3.0 2JZ-GE|.7",{r:3,o:{spoiler:1,round:1,roof:32,rx1:98,rx2:138,hood:56,wr:16}}],
["Nissan","Skyline GT-R R34","coupe","coupe",60000,120000,1999,2002,15,"2.6 RB26DETT",{r:3,o:{spoiler:1,x1:16,x2:226,wb:[60,186],wr:17}}],
["Lancia","Delta HF Integrale","hatch","hatchM",30000,60000,1988,1994,12,"2.0 16v Turbo",{r:3,o:{boxy:1,spoiler:1,wr:15}}],
["Ford","Sierra RS Cosworth","hatch","hatchM",25000,50000,1986,1992,12,"2.0 Cosworth",{r:3,o:{boxy:1,spoiler:1,x1:20,x2:224,rw:22,dk:36,rx1:72,wb:[62,182]}}],
["BMW","M3 E30","coupe","coupe",45000,90000,1986,1991,14,"2.3 S14",{r:3,o:{boxy:1,kink:1,spoiler:1,x1:26,x2:218,wb:[64,180],wr:15}}],
["Porsche","911 964","coupe","coupe",50000,100000,1989,1994,16,"Carrera 2,Carrera 4|1.08,Turbo|1.5",{r:3,g:"por",o:{round:1,x1:26,x2:222,rw:28,dk:44,rx1:72,rx2:136,hood:57,wb:[66,180]}}],
["Mercedes","190E 2.5-16 Evo II","sedan","sedanS",90000,160000,1990,1990,18,"2.5 16v",{r:3,o:{boxy:1,spoiler:1,wr:16}}],
];
const RARITY=[null,{k:"rare",n:"Rets",ic:"💠",col:"#6fc3ff",w:.12,coll:1.25},{k:"epic",n:"Episks",ic:"🟣",col:"#c08bff",w:.035,coll:1.5},{k:"leg",n:"Leģendārs",ic:"🏆",col:"#ffd34d",w:.008,coll:1.8}];
/* Siluetu sagataves (sānskats 240×100); katrs modelis tās vēl pielāgo */
const SHAPE_TPL={
  sedanS:{t:"sedan",x1:16,x2:226,roof:26,belt:50,rw:68,dk:49,rx1:98,rx2:148,ws:178,hood:51,wr:15,wb:[60,182]},
  sedanM:{t:"sedan",x1:14,x2:228,roof:27,belt:49,rw:66,dk:48,rx1:98,rx2:150,ws:182,hood:51,wr:16,wb:[58,186]},
  sedanL:{t:"sedan",x1:10,x2:232,roof:26,belt:49,rw:64,dk:48,rx1:96,rx2:148,ws:180,hood:50,wr:16,wb:[56,190]},
  sedanXL:{t:"sedan",x1:6,x2:236,roof:26,belt:49,rw:62,dk:47,rx1:94,rx2:152,ws:184,hood:50,wr:17,wb:[54,194]},
  hatchS:{t:"hatch",x1:46,x2:214,roof:27,belt:51,rw:48,dk:42,rx1:70,rx2:128,ws:164,hood:55,wr:14,wb:[80,174]},
  hatchM:{t:"hatch",x1:40,x2:220,roof:25,belt:50,rw:41,dk:33,rx1:56,rx2:136,ws:166,hood:52,wr:15,wb:[76,178]},
  wagonM:{t:"wagon",x1:14,x2:226,roof:26,belt:50,rw:15,dk:30,rx1:22,rx2:146,ws:176,hood:52,wr:15,wb:[58,182],rails:1},
  wagonL:{t:"wagon",x1:12,x2:228,roof:26,belt:49,rw:13,dk:31,rx1:24,rx2:148,ws:180,hood:50,wr:16,wb:[56,186],rails:1},
  suvS:{t:"suv",x1:34,x2:220,roof:18,belt:44,rw:35,dk:22,rx1:38,rx2:146,ws:170,hood:44,wr:17,wb:[72,180]},
  suvM:{t:"suv",x1:20,x2:224,roof:17,belt:44,rw:21,dk:22,rx1:26,rx2:148,ws:174,hood:44,wr:17,wb:[62,184],rails:1},
  suvL:{t:"suv",x1:10,x2:230,roof:16,belt:43,rw:11,dk:20,rx1:16,rx2:150,ws:178,hood:44,wr:18,wb:[54,188],rails:1},
  van:{t:"van",x1:26,x2:220,roof:14,belt:46,rw:26,dk:16,rx1:28,rx2:152,ws:180,hood:50,wr:14,wb:[66,180],tall:1},
  mpv:{t:"van",x1:24,x2:222,roof:18,belt:47,rw:25,dk:22,rx1:30,rx2:140,ws:186,hood:52,wr:15,wb:[64,182]},
  vanL:{t:"van",x1:8,x2:230,roof:8,belt:44,rw:8,dk:10,rx1:10,rx2:186,ws:212,hood:44,wr:15,wb:[52,190],tall:1,boxy:1},
  coupe:{t:"coupe",x1:22,x2:226,roof:31,belt:52,rw:58,dk:47,rx1:96,rx2:140,ws:180,hood:55,wr:16,wb:[64,186]}};
/* Katras markas restes stils (pēc īstā auto „sejas”) */
const MAKE_GR={VW:"vw","Škoda":"skoda",Audi:"frame",BMW:"kidney",Mercedes:"merc",Volvo:"volvo",Lada:"lada",Toyota:"toy",Honda:"hon",Opel:"opel",Ford:"ford",
  Peugeot:"peug",Renault:"ren","Citroën":"cit",Nissan:"nis",Mazda:"maz",Mitsubishi:"mit",Subaru:"sub",Kia:"kia",Hyundai:"hyu",Lexus:"lex","Land Rover":"lr",
  Porsche:"por",Tesla:"tes",Fiat:"fiat",Seat:"seat",Bentley:"bent",GAZ:"volga",Lancia:"lan"};
const MODELS=CAR_ROWS.map(([make,model,body,tpl,lo,hi,y0,y1,lvl,eng,x])=>({make,model,body,tpl,base:[lo,hi],yr:[y0,y1],lvl,eng:eng.split(","),g:x.g,o:x.o,r:x.r||0}));
/* Vecie saglabājumi: agrākie modeļu nosaukumi → paaudze pēc gada */
const OLD_MODEL={"Opel Astra":()=>"Astra G","Renault Clio":()=>"Clio II","Peugeot 307":()=>"307","VW Golf":y=>y>=2004?"Golf V":"Golf IV","Ford Focus":y=>y>=2005?"Focus II":"Focus I",
  "Toyota Corolla":y=>y>=2007?"Corolla E15":"Corolla E12","Škoda Octavia":y=>y>=2004?"Octavia II":"Octavia I","Honda Civic":()=>"Civic VIII","Volvo V70":y=>y>=2008?"V70 III":"V70 II",
  "VW Passat":y=>y>=2011?"Passat B7":y>=2005?"Passat B6":"Passat B5","VW Passat universālis":()=>"Passat B5","Audi A4":y=>y>=2008?"A4 B8":y>=2005?"A4 B7":"A4 B6",
  "BMW 3. sērija":y=>y>=2005?"3. sērija E90":"3. sērija E46","BMW 318i E36":()=>"3. sērija E36","Toyota RAV4":y=>y>=2006?"RAV4 III":"RAV4 II",
  "Mercedes E klase":y=>y>=2009?"E klase W212":"E klase W211","Volvo XC90":()=>"XC90 I","Audi Q7":()=>"Q7 4L"};
function migrateCar(c){if(!c)return;const f=OLD_MODEL[c.make+" "+c.model];if(f)c.model=f(c.year||2004)}
/* Īstām mašīnām raksturīgās krāsas pa laikmetiem */
const CC={silver:"#b9bec6",grey:"#6e747c",black:"#23252b",white:"#eef0f2",navy:"#23365c",blue:"#2f6db5",red:"#b3262b",green:"#2f5a43",wine:"#6b1f2b",beige:"#c9b99a",teal:"#2e6f73",
  gold:"#b9a26a",brown:"#6a4a33",yellow:"#e0b020",orange:"#d46a1f",sky:"#8fb3cf",lime:"#8fbf3a",vred:"#d01f2f",cream:"#e7dcc0"};
function carColor(m,year){const prem=["BMW","Mercedes","Audi","Lexus","Porsche","Land Rover","Bentley","Tesla"].includes(m.make)||m.lvl>=12;
  const W=year<1990?{beige:3,cream:3,wine:3,green:3,sky:2,navy:2,red:2,white:2,brown:2,yellow:1,silver:1,black:1}
    :year<2000?{green:4,wine:3,navy:3,teal:3,silver:3,red:3,black:2,white:2,beige:2,blue:2,grey:1}
    :year<2010?{silver:8,grey:4,black:4,navy:3,blue:2,red:2,white:1,wine:1,green:1,gold:1}
    :{white:5,black:5,grey:5,silver:4,blue:2,navy:1,red:1,brown:1};
  const w={...W};if(prem){w.black=(w.black||0)+5;w.grey=(w.grey||0)+3;w.silver=(w.silver||0)+2;delete w.lime;delete w.yellow}
  if(m.r>=1||m.body==="coupe"){w.red=(w.red||0)+3;w.yellow=(w.yellow||0)+1;w.vred=2;w.blue=(w.blue||0)+2}
  if(m.body==="van"){w.white=(w.white||0)+6}
  let tot=0;for(const k in w)tot+=w[k];let r=Math.random()*tot;for(const k in w){r-=w[k];if(r<=0)return CC[k]}return CC.silver}
/* Tūnings: ko pārdevēji „ieguldījuši”. Lielākajai daļai pircēju tas samazina vērtību. */
const TUNE={low:{n:"Pazemināts",ic:"⬇️",hit:.06},rims:{n:"Lieli diski",ic:"🛞",hit:.02},neon:{n:"Neons",ic:"💡",hit:.04},wing:{n:"Spārns",ic:"🪽",hit:.05},
  pipe:{n:"Taisnā plūsma",ic:"🔊",hit:.05},tint:{n:"Tonēti stikli",ic:"🕶️",hit:.02},chip:{n:"Čipots",ic:"⚙️",hit:.03},kit:{n:"Aero kits",ic:"🏁",hit:.05}};
const TUNE_CLAIMS=["Tūningā ieguldīju €{s}. Atdodu par mašīnas cenu.","Pazemināts, skaļš, ar neonu. Kas zina, tas sapratīs.","Projekts gandrīz pabeigts, trūkst laika. Čeki par detaļām ir.",
  "Uz šoviem dabūju 2. vietu. Bez kautrēšanās.","Tīrs stils, nekas nav pirkts lētāk par €200.","Skaņa kā lidmašīnai. Kaimiņi priecājas."];
function rollTune(m){if(!["hatch","sedan","coupe","wagon"].includes(m.body)||m.lvl>14)return null;
  if(Math.random()>(m.r?.22:.1))return null;const ks=Object.keys(TUNE).sort(()=>Math.random()-.5).slice(0,ri(2,4));return ks}
const tuneHit=c=>(c.tune||[]).reduce((s,k)=>s+(TUNE[k]?TUNE[k].hit:0),0);
const tuneCost=c=>r10(10+(c.tune||[]).length*10+c.base*tuneHit(c)*.45);
/* Restes pēc markas: u = attālums no vidus (sānis), v = augstums virs bampera apakšas. f pildījums, rim mala, hb/vb līnijas, b emblēmas krāsa */
const GRS={
  vw:{pts:[[-.42,.4],[.42,.4],[.42,.31],[-.42,.31]],pts2:[[-.34,.22],[.34,.22],[.34,.12],[-.34,.12]],f:"#18171f",rim:"#d9dde5",b:"#dfe3ea",bz:.31},
  skoda:{pts:[[-.36,.42],[.36,.42],[.3,.2],[-.3,.2]],f:"#141319",rim:"#d9dde5",vb:7,b:"#4ba82e",bz:.42},
  toy:{pts:[[-.42,.4],[.42,.4],[.34,.18],[-.34,.18]],f:"#16151c",rim:"#c9ced8",hb:2,b:"#dfe3ea",bz:.31},
  hon:{pts:[[-.42,.4],[.42,.4],[.42,.32],[-.42,.32]],f:"#d4d8e0",pts2:[[-.36,.3],[.36,.3],[.32,.18],[-.32,.18]],b:"#dfe3ea",bz:.36},
  opel:{pts:[[-.45,.38],[.45,.38],[.4,.2],[-.4,.2]],f:"#17161d",bar:[.28,.31],b:"#e8ebf0",bz:.3},
  ford:{pts:[[-.4,.42],[.4,.42],[.44,.3],[.34,.12],[-.34,.12],[-.44,.3]],f:"#1a1a22",rim:"#bfc4cc",hb:3,b:"#1d4fa3",bz:.33},
  peug:{pts:[[-.55,.3],[.55,.3],[.5,.1],[-.5,.1]],f:"#141319",rim:"#c9ced8",pts2:[[-.3,.4],[.3,.4],[.3,.35],[-.3,.35]],b:"#dfe3ea",bz:.37},
  ren:{pts:[[-.38,.38],[.38,.38],[.38,.22],[-.38,.22]],f:"#16151c",hb:2,dia:"#e9d98a"},
  cit:{pts:[[-.4,.38],[.4,.38],[.38,.18],[-.38,.18]],f:"#16151c",chev:1},
  nis:{pts:[[-.4,.4],[.4,.4],[.4,.18],[-.4,.18]],f:"#16151c",u:1,b:"#dfe3ea",bz:.3},
  maz:{pts:[[-.4,.4],[.4,.4],[.36,.2],[0,.12],[-.36,.2]],f:"#141319",rim:"#d9dde5",b:"#dfe3ea",bz:.3},
  mit:{pts:[[-.42,.38],[.42,.38],[.42,.2],[-.42,.2]],f:"#141319",bar:[.27,.31],b:"#d3202a",bz:.3},
  sub:{pts:[[-.38,.38],[.38,.38],[.44,.28],[.38,.18],[-.38,.18],[-.44,.28]],f:"#141319",rim:"#c9ced8",hb:2,b:"#1d4fa3",bz:.28},
  kia:{pts:[[-.42,.38],[-.06,.36],[0,.32],[.06,.36],[.42,.38],[.38,.2],[.06,.22],[0,.25],[-.06,.22],[-.38,.2]],f:"#141319",rim:"#c9ced8",b:"#dfe3ea",bz:.34},
  hyu:{pts:[[-.32,.38],[.32,.38],[.44,.24],[.36,.08],[-.36,.08],[-.44,.24]],f:"#141319",rim:"#c9ced8",hb:3,b:"#dfe3ea",bz:.3},
  lex:{pts:[[-.4,.42],[.4,.42],[.18,.28],[.42,.06],[-.42,.06],[-.18,.28]],f:"#121117",rim:"#d9dde5",hb:4,b:"#dfe3ea",bz:.34},
  lr:{pts:[[-.48,.4],[.48,.4],[.48,.22],[-.48,.22]],f:"#2a2c33",rim:"#9aa0aa",hb:3,vb:9,b:"#0b5a3a",bz:.31},
  por:{none:1,low:[[-.55,-.28],[-.14,.14],[.28,.55]]},
  tes:{none:1,b:"#c9ced8",bz:.3},
  fiat:{pts:[[-.2,.34],[.2,.34],[.2,.24],[-.2,.24]],f:"#16151c",pts2:[[-.4,.16],[.4,.16],[.36,.08],[-.36,.08]],b:"#b3262b",bz:.29},
  seat:{pts:[[-.42,.38],[.42,.38],[.36,.2],[-.36,.2]],f:"#141319",hb:3,b:"#dfe3ea",bz:.3},
  bent:{pts:[[-.34,.46],[.34,.46],[.34,.12],[-.34,.12]],f:"#3a3a40",rim:"#eef0f4",hb:5,vb:6,b:"#eef0f4",bz:.48},
  volga:{pts:[[-.6,.38],[.6,.38],[.6,.2],[-.6,.2]],f:"#cfd3da",vb:12,vbc:"#2a2a33",b:"#d3202a",bz:.42},
  niva:{pts:[[-.46,.38],[.46,.38],[.46,.2],[-.46,.2]],f:"#1d1c24",rim:"#cfd3da",hb:3},
  gkl:{pts:[[-.4,.44],[.4,.44],[.4,.18],[-.4,.18]],f:"#141319",rim:"#d9dde5",hb:3,b:"#eef0f4",bz:.31},
  lan:{pts:[[-.18,.4],[.18,.4],[.12,.2],[-.12,.2]],f:"#141319",rim:"#d9dde5",pts2:[[-.5,.34],[-.22,.34],[-.22,.24],[-.5,.24]],pts3:[[.22,.34],[.5,.34],[.5,.24],[.22,.24]]}};
function grillSvg(g,gx,mY,zb,D){const k=D/1.55,Q=(pts,f,a)=>poly(pts.map(([u,v])=>P(gx,mY+u*k,zb+v)),f,a||"");
  const rimA=g.rim?`stroke="${g.rim}" stroke-width=".9" stroke-linejoin="round"`:"";let s="";
  if(g.low)for(const[a,b]of g.low)s+=Q([[a,.16],[b,.16],[b,.06],[a,.06]],"#111016");
  if(g.pts){s+=Q(g.pts,g.f,rimA);const us=g.pts.map(p=>p[0]),vs=g.pts.map(p=>p[1]),u0=Math.min(...us),u1=Math.max(...us),v0=Math.min(...vs),v1=Math.max(...vs);
    if(g.hb)for(let i=1;i<=g.hb;i++){const v=v0+(v1-v0)*i/(g.hb+1);s+=Q([[u0*.92,v],[u1*.92,v],[u1*.92,v+.012],[u0*.92,v+.012]],"rgba(255,255,255,.28)")}
    if(g.vb)for(let i=1;i<g.vb;i++){const u=u0+(u1-u0)*i/g.vb;s+=Q([[u-.008,v1-.01],[u+.008,v1-.01],[u+.008,v0+.01],[u-.008,v0+.01]],g.vbc||"rgba(255,255,255,.3)")}}
  if(g.pts2)s+=Q(g.pts2,g.f,rimA);if(g.pts3)s+=Q(g.pts3,g.f,rimA);
  if(g.bar)s+=Q([[-.45,g.bar[1]],[.45,g.bar[1]],[.45,g.bar[0]],[-.45,g.bar[0]]],"#d9dde5");
  if(g.chev)for(const v of [.27,.33])s+=`<polyline points="${pt([P(gx,mY-.38*k,zb+v-.03),P(gx,mY,zb+v+.03),P(gx,mY+.38*k,zb+v-.03)])}" stroke="#e3e6ec" stroke-width="1.6" fill="none"/>`;
  if(g.u)s+=`<polyline points="${pt([P(gx,mY-.26*k,zb+.4),P(gx,mY-.2*k,zb+.2),P(gx,mY+.2*k,zb+.2),P(gx,mY+.26*k,zb+.4)])}" stroke="#e3e6ec" stroke-width="1.3" fill="none"/>`;
  if(g.dia)s+=Q([[0,.37],[.06,.3],[0,.23],[-.06,.3]],g.dia);
  if(g.b){const z=g.bz||.3;s+=Q([[-.05,z+.035],[.05,z+.035],[.05,z-.035],[-.05,z-.035]],g.b,'stroke="rgba(0,0,0,.35)" stroke-width=".5"')}
  return s}
/* Birkas kartītēm: retums un tūnings */
function carBadges(c,big){let h="";if(c.rar){const R=RARITY[c.rar];h+=`<span class="tag rarb r${c.rar}">${R.ic} ${R.n}</span>`}
  if(c.tune&&c.tune.length)h+=big?c.tune.map(k=>`<span class="tag tun">${TUNE[k].ic} ${TUNE[k].n}</span>`).join(""):`<span class="tag tun">🔧 Tūnēts ${c.tune.map(k=>TUNE[k].ic).join("")}</span>`;
  return h?(big?h:`<div class="tags" style="margin-top:5px">${h}</div>`):""}
function untune(cid){const c=S.owned.find(x=>x.id===cid);if(!c||!c.tune||c.job||c.listed||c.arrive)return;const p=tuneCost(c);
  if(S.money<p){toast(`Vajag ${eur(p)}.`,"bad");return}spend(p);c.inv+=p;const was=c.tune.length;c.tune=null;addXp(3);snd("done");
  toast(`🔧 ${c.make} ${c.model} atgriezts standartā (${was} lietas noņemtas). Tagad to grib vairāk pircēju.`,"good");refresh(cid)}
function tuneHtml(c,mine){const h=Math.round(tuneHit(c)*100),p=tuneCost(c),dis=c.job||c.listed||c.arrive;
  return `<div class="tunebox"><b>🔧 Tūnēts:</b> ${c.tune.map(k=>TUNE[k].ic+" "+TUNE[k].n).join(", ")}<div class="sub2">Lielākā daļa pircēju par to nemaksā: vērtība −${h}%. Pārdevējs domā otrādi.</div>
    ${mine?`<button class="btn sm" style="margin-top:6px" ${dis?"disabled":""} onclick="untune('${c.id}')">Atgriezt standartā · ${eur(p)}</button>`:""}</div>`}
